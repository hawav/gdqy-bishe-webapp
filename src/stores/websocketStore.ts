import { defineStore } from 'pinia';

type ConnectionStatus = 'disabled' | 'disconnected' | 'connected' | 'connecting' | 'error'

export const useWebSocketStore = defineStore('websocket', {
    state: () => ({
        connectionStatus: 'disabled' as ConnectionStatus, // 可选：connecting, connected, disconnected
        lastMessage: null,
    }),
    getters: {
        enabled: state => state.connectionStatus != 'disabled',
        connected: state => state.connectionStatus == 'connected',
        connecting: state => state.connectionStatus == 'connecting'
    },
    actions: {
        setConnectionStatus(status: ConnectionStatus) {
            this.connectionStatus = status;
        },
    },
});

export type WebSocketStore = ReturnType<typeof useWebSocketStore>;
