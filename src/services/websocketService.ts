import type { DialStore } from "@/stores/dialStore";
import { type WebSocketStore } from "@/stores/websocketStore";
import { dial, type DialControllerState, type Finger } from "./dialService";
import { EventBus } from "./eventbus";
import config from "@/config";
import { handleWebSocketMessage } from "@/handlers/websocket";

type Event = 'connected';
type Handlers = {
    'connected': () => void
};

export class WebSocketService {
    private socket: WebSocket | null = null;
    private wsStore: WebSocketStore = null!;
    private dialStore: DialStore = null!;

    setStores(wsStore: WebSocketStore, dialStore: DialStore) {
        this.wsStore = wsStore;
        this.dialStore = dialStore;
    }

    // private reconnectAttempts = 0;
    // private maxReconnectAttempts = 5;

    constructor(private url: string) { }

    private bus: EventBus<Event, Handlers> = new EventBus();

    addOnConnectedListener(handler: () => void) {
        this.bus.addEventListener('connected', handler);
    }

    start() {
        if (this.wsStore === null || this.dialStore === null) {
            console.error('没有提供 store，不允许连接 websocket');
            return;
        }

        console.log('正在连接 ' + this.url);
        if (this.socket) {
            this.socket.onmessage = this.socket.onerror = this.socket.onclose = this.socket.onopen = () => { };
        }
        this.socket = new WebSocket(this.url);

        this.wsStore.setConnectionStatus('connecting');

        this.socket.onopen = () => {
            this.wsStore.setConnectionStatus('connected');
            console.log('WebSocket connected');

            this.bus.emit('connected');
        };

        this.socket.onmessage = (event) => {
            handleWebSocketMessage(event.data);

            const [cmd, data] = event.data.split(':') as string[];
            switch (cmd) {
                case 'p':
                    {
                        const v = +data;
                        if (!Number.isNaN(v)) {
                            this.dialStore.updateMotorPos(v);
                            dial.updatePos(v)
                        }
                        break;
                    }
                case 'd': {
                    // d:i
                    this.dialStore.setKeyDown(data as Finger);
                    break;
                }
                case 'u': {
                    // u:i
                    this.dialStore.setKeyUp(data as Finger);
                    break;
                }
                case 'k': {
                    // const v = +data;
                    // if (!Number.isNaN(v)) {
                    //     // console.log(v);
                    //     dial.updateKeys(data as Finger);
                    // }
                    break;
                }
                case 's': {
                    dial.updateState(data as DialControllerState);
                    break;
                }
                default: {
                    if (cmd.startsWith('*')) {
                        const ctx = cmd.substring(1);
                        const v = +data;
                        if (!Number.isNaN(v)) {
                            // console.log(v);
                            dial.updateValue(ctx, v);
                        }
                    } else {
                        console.warn(event.data);
                    }
                    break;
                }
            }
        };

        this.socket.onclose = () => {
            console.log('WebSocket disconnected');
            // 尝试重连
            // if (this.reconnectAttempts < this.maxReconnectAttempts) {
            setTimeout(() => {
                // this.reconnectAttempts++;
                this.start();
            }, 3000);
            // }, 3000 * this.reconnectAttempts);
            // }
            // 通知 Pinia 更新状态
        };

        this.socket.onerror = (error) => {
            console.error('WebSocket error:', error);
            // 通知 Pinia 更新状态
            this.wsStore.setConnectionStatus('error');
        };
    }

    send(data: any) {
        if (this.socket && this.socket.readyState === WebSocket.OPEN) {
            this.socket.send(JSON.stringify(data));
        }
    }

    stop() {
        if (this.socket) {
            this.socket.close();
            this.socket = null;
        }

        this.wsStore.setConnectionStatus('disabled');
    }
}

export const wsService = new WebSocketService(config.connection.ws);
