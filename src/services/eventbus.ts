export class EventBus<Event extends string, Handlers extends Record<Event, (...args: any[]) => void>> {
    private listners: { [E in Event]?: Array<Handlers[E]> } = {};
    emit<E extends Event>(ev: E, ...payload: Parameters<Handlers[E]>) {
        // 获取对应事件的监听器数组
        const listeners = this.listners[ev] || [];
        // 遍历并调用每个监听器
        for (const listener of listeners) {
            listener(...payload);
        }
    }

    addEventListeners(handlers: { [E in Event]?: Handlers[E] }) {
        Object.entries(handlers).forEach(([ev, handler]) => {
            if (!handler) return;
            this.addEventListener(ev as Event, handler);
        });
    }

    addEventListener<E extends Event>(ev: E, cb: Handlers[E]) {
        // 初始化事件监听器数组（如果不存在）
        if (!this.listners[ev]) {
            this.listners[ev] = [];
        }
        if (this.listners[ev]?.length > 0) {
            console.error('事件重复注册');
        }
        // 添加回调到监听器数组
        this.listners[ev].push(cb);
    }

    removeEventListeners(handlers: { [E in Event]?: Handlers[E] }) {
        Object.entries(handlers).forEach(([ev, handler]) => {
            if (!handler) return;
            this.removeEventListener(ev as Event, handler);
        });
    }

    removeEventListener<E extends Event>(ev: E, cb: Handlers[E]) {
        const listeners = this.listners[ev];
        if (listeners) {
            this.listners[ev] = listeners.filter(listener => listener !== cb) as any;
            if (this.listners[ev]!.length === 0) {
                delete this.listners[ev];
            }
        }
    }
}