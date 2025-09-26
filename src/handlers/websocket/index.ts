import { contextService } from "@/services/contextService";

const regex = new RegExp('^\\*(.+):(.+)$');

export function handleWebSocketMessage(line: string) {
    const res = regex.exec(line);
    if (!res || res.length != 3) return;
    const context = res[1];
    const msg = res[2];

    contextService.handleContextMessage(context, msg);
}