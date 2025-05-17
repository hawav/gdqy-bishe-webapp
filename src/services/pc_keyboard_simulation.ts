import { dial, KeyHelper } from "./dialService";

const config = {
    timeout: {
        doubletap: 300,
        longpress: 500,
    }
}

const keydownHandler = (k: KeyboardEvent) => {
    const keyCode = keymap[k.key];
    if (keyCode === undefined) return;
    // const key = new KeyHelper({

    // });

    // 更新 dial.store
    // if (dial.dial.store) {
    //     const before = dial.dial.store.key;
    //     dial.dial.store.setKeyDown(keyCode);
    //     if (dial.dial.store.key === before) return;
    // }

    // // // 如果是 k0 按下，需要切换轴
    // // if (key.isK0Down) {
    // //     dial.syncRange();
    // // }

    // lastDown[keyCode] = Date.now();

    // dial.clearTimeoutPress();

    // dial.timeoutpress = setTimeout(() => {
    //     dial.timeoutpress = null;
    //     // 处理长按
    //     if (key.numOfPress === 1) {
    //         dial.emit('longpress', key);
    //     }
    // }, dial.config.timeout.longpress);

    k.preventDefault();
    k.stopPropagation();
}

const keyupHandler = (k: KeyboardEvent) => {
    const keyCode = keymap[k.key];
    if (keyCode === undefined) return;

    clearTimeoutPress();

    // if (dial.store) {
    //     const key = new KeyHelper(dial.store.imprint);

    //     dial.store.setKeyUp(keyCode)
    //     if (dial.store.key === 0) {
    //         // 全部松开了
    //         dial.store.imprint = 0;
    //         if (key.numOfPress === 1) {
    //             const isLongPress = Date.now() - lastDown[keyCode] >= config.timeout.longpress;
    //             if (!isLongPress) {
    //                 // 仅按下了一个按键，那么认为是单击
    //                 setTimeout(() => {
    //                     if (timeouttap !== null) {
    //                         // 双击
    //                         clearTimeout(timeouttap);
    //                         timeouttap = null;
    //                         emit('doubletap', key);
    //                     } else {
    //                         // 单击
    //                         timeouttap = setTimeout(() => {
    //                             timeouttap = null;
    //                             emit('tap', key);
    //                         }, config.timeout.doubletap);
    //                     }
    //                 })
    //             }
    //         }
    //     }

    //     // 如果是 k0 松开，需要切换轴
    //     if (key.isK0Down) {
    //         syncRange();
    //     }
    // };

    lastUp[keyCode] = Date.now();

    k.preventDefault();
    k.stopPropagation();
}

const keymap: any = {
    'j': 1,
    'k': 2,
    'l': 3,
    ';': 4,
    ' ': 0
};

let timeoutpress: number | null = null
let timeouttap: number | null = null

const lastDown: number[] = [];
const lastUp: number[] = [];

function clearTimeoutPress() {
    if (timeoutpress) {
        clearTimeout(timeoutpress);
        timeoutpress = null;
    }
}

export function add_pc_keyboard_listeners() {
    window.addEventListener('keydown', keydownHandler);
    window.addEventListener('keyup', keyupHandler);
}

export function remove_pc_keyboard_listeners() {
    window.removeEventListener('keydown', keydownHandler);
    window.removeEventListener('keyup', keyupHandler);
}
