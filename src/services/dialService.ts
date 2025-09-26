import type { DialStore } from "@/stores/dialStore";
import { onBeforeUnmount, onMounted } from "vue";
import { dialAPI } from "./dialAPI";
import { add_pc_keyboard_listeners, remove_pc_keyboard_listeners } from "./pc_keyboard_simulation";
import _ from "lodash";
import { EventBus } from "./eventbus";
import type { Context } from "@/model/context";
import { contextService } from "./contextService";


interface KeyStatus {
    key_thumb: boolean;   // 大拇指按键状态
    key_index: boolean;   // 食指按键状态
    key_middle: boolean;  // 中指按键状态
}

export class KeyHelper {
    constructor(private raw: KeyStatus) { }

    get isK0Down() {
        return this.raw.key_thumb
    }

    get isK1Down() {
        return this.raw.key_index
    }

    get isK2Down() {
        return this.raw.key_middle
    }
}

export type Finger = 'index' | 'middle';

type Event = keyof Handlers;
type OnTapHandler = (key: Finger) => void;
type OnPositionChangedHandler = (pos: number) => void;

type Handlers = {
    'tap': OnTapHandler,
    'doubletap': OnTapHandler,
    'longpress': OnTapHandler,
    'turn': OnPositionChangedHandler,
}

type Axis = 'main' | 'aux';
type UseKeyConfig = {
    // ================ 按键类 ================
    // 单击食指具有开关语义，切换视频的播放与暂停、子菜单的显示和隐藏等。
    ontap?: OnTapHandler,
    // 双击食指具有展开收起语义，切换视频的宽屏播放和窄屏播放等。
    ondoubletap?: OnTapHandler,
    // 长按食指具有详情语义，查看视频详细信息、查看功能项说明等。
    onlongpress?: OnTapHandler,
};

type Config = {
    // ================ 位置 ================
    left?: number,
    right?: number,
    length?: number,
    now?: number,

    // ================ 线性轴类 ================
    // 主轴服务常用功能，如音量调节、菜单选择等，通常不涉及状态的改变。
    // 辅助轴服务次常用功能，如视频切换、修改选项等，通常会改变系统状态。
    onposchanged?: OnPositionChangedHandler,
};

const key_map: { [key: number]: { key: number, pos: number, thumb: boolean } } = {

}

export type DialControllerState = 'homing' | 'standby' | 'holding' | 'normal';

class DialService {
    // 单击食指具有开关语义，切换视频的播放与暂停、子菜单的显示和隐藏等。
    addContext(ctx: Context) {
        contextService.addContext(ctx);

        dial.contexts[ctx.name] = ctx;
    }
    activateContext(name: string) {
        this.store?.setContext(name);
        const ctx = dial.contexts[name];
        if (!ctx) throw '上下文不存在';
        dialAPI.setContext(ctx);
    }
    contexts: { [ctx: string]: Context } = {}
    updateValue(ctx: string, data: number) {
        const context = this.contexts[ctx];
    }
    updateState(state: DialControllerState) {
        this.store?.updateState(state);
    }
    private key_status: KeyStatus = {
        key_thumb: false,
        key_index: false,
        key_middle: false
    };
    // updateKeys(k: number) {
    //     for (let i = 0; i < 9; ++i) {
    //         const prev_key_status: KeyStatus = _.cloneDeep(this.key_status);

    //         if ((k & (1 << i)) !== 0) {
    //             if (!(i in key_map)) {
    //                 const pos = this.physicalPos;
    //                 const keyPos = ((pos + i / 9) % 1) * 360;

    //                 const thumb = this.store!.key_num == 0 && keyPos >= 110 && keyPos <= 270;
    //                 key_map[i] = { key: this.store!.key_num + 1, pos: keyPos, thumb };

    //                 if (thumb) {
    //                     this.key_status.key_thumb = true;
    //                     console.log('大拇指按下');
    //                     this.store?.setKeyDown(0);
    //                 } else {
    //                     this.key_status.key_index = true;
    //                     this.store?.setKeyDown(key_map[i].key);
    //                 }
    //             }
    //         } else {
    //             if (i in key_map) {
    //                 const key = key_map[i];
    //                 delete key_map[i];

    //                 if (key.thumb) {
    //                     this.key_status.key_thumb = false;
    //                     this.store?.setKeyUp(0);
    //                 } else {
    //                     this.key_status.key_index = false;
    //                     this.store?.setKeyUp(key.key);
    //                 }
    //             }
    //         }

    //         // 变更
    //         this.handleKeyChanged(prev_key_status, this.key_status);
    //     }
    // }

    handleKeyChanged(prev: KeyStatus, now: KeyStatus) {
        if (prev.key_index && !now.key_index) {
            // 食指松开
            this.emit('tap', 'index');
        }
    }

    useKeys({ ontap, ondoubletap, onlongpress }: UseKeyConfig) {
        onMounted(() => {
            this.bus.addEventListeners({
                tap: ontap,
                doubletap: ondoubletap,
                longpress: onlongpress,
            });
        });

        onBeforeUnmount(() => {
            this.bus.removeEventListeners({
                tap: ontap,
                doubletap: ondoubletap,
                longpress: onlongpress,
            });
        });
    }

    useAxis(axis: Axis, { left, now, right, length, onposchanged: onposchanged }: Config) {
        onMounted(() => {
            this.bus.addEventListeners({
                turn: onposchanged,
            });

            // 从 length 计算 right
            const hasLength = length !== undefined;
            const hasRight = right !== undefined;
            const deriveRight = hasLength && !hasRight;
            if (deriveRight) right = length - 1;

            dial.setPos(axis, left, now, right);

            if (onposchanged) {
                const dialPosition = dial.pos;
                const hasDialPosition = dialPosition !== undefined;
                const axisIsActive = axis === this.activeAxis;
                const shouldNotifyCurrentPosition = hasDialPosition && axisIsActive;
                if (shouldNotifyCurrentPosition) onposchanged(dialPosition);
                else if (now !== undefined) onposchanged(now);
            }
        });
        onBeforeUnmount(() => {
            this.bus.removeEventListeners({
                turn: onposchanged,
            });
        });
    }
    useMainAxis(config: Config) {
        this.useAxis('main', config);
    }
    useAuxAxis(config: Config) {
        this.useAxis('aux', config);
    }
    // setBoundary(idx: number, max: number) {
    //     if (!this.pos) return;
    //     this.min = this.pos - idx;
    //     this.max = this.pos - idx + max - 1;
    //     dialAPI.setMotorRange(this.min, this.max);
    // }
    setPos(axis: Axis, min?: number, pos?: number, max?: number) {
        if (min === null && pos === null && max === null) return;

        if (this.min === min && this.pos == pos && this.max == max) return;

        if (min === undefined) min = this.min;
        if (max === undefined) max = this.max;
        if (pos === undefined) pos = this.pos;

        if (min === undefined ||
            max === undefined ||
            pos === undefined) {
            console.error('未指定上下限');
            return;
        }

        this.ranges[axis].min = min;
        this.ranges[axis].max = max;
        this.ranges[axis].pos = pos;

        if (axis === this.activeAxis)
            this.syncRange();
    }

    syncRange() {
        if (this.min === undefined || this.pos === undefined || this.max === undefined) {
            return;
        }
        console.log(this.activeAxis);
        dialAPI.setPos(this.min, this.pos, this.max);
    }

    get k0() {
        return this.store?.key0
    }

    public get min() { return this.ranges[this.activeAxis].min };
    public get max() { return this.ranges[this.activeAxis].max };
    public get pos() { return this.ranges[this.activeAxis].pos };
    public physicalPos = 0;

    get activeAxis() {
        return this.k0 ? 'aux' : 'main'
    }

    private ranges: {
        [A in Axis]: { min?: number, max?: number, pos?: number }
    } = {
            'main': {},
            'aux': {},
        }

    updatePos(pos: number) {
        this.physicalPos = pos;
        pos = Math.round(pos);
        if (this.min !== undefined && pos < this.min) return;
        if (this.max !== undefined && pos > this.max) return;
        if (this.pos !== undefined && this.pos !== pos) {
            this.emit('turn', pos);
        }
        this.ranges[this.activeAxis].pos = pos;
    }
    private emit<E extends Event>(ev: E, ...payload: Parameters<Handlers[E]>) {
        this.bus.emit(ev, ...payload);
    }

    store?: DialStore;


    setStore(store: DialStore) {
        this.store = store;
    }

    start() {
        add_pc_keyboard_listeners();
    }

    stop() {
        remove_pc_keyboard_listeners();
    }

    private bus = new EventBus();
}

export const dial = new DialService();
