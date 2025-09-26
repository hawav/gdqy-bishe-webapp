import { Context } from "@/model/context";

class ContextService {
    activate(ctxName: string) {
        const ctx = this.contexts[ctxName];
        if (!ctx) throw '不存在这个环境';
    }
    private contexts: { [ctx: string]: Context } = {}

    addContext(context: Context) {
        if (this.contexts[context.name]) throw `环境 ${context.name} 已存在`;

        this.contexts[context.name] = context;
    }

    handleContextMessage(name: string, raw: string) {
        const ctx = this.contexts[name];
        if (!ctx) throw `环境 ${name} 不存在`;
        ctx.onmessage(ctx.processMessage(raw));
    }
}

export const contextService = new ContextService();
