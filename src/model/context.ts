import { dial, type Finger } from "@/services/dialService";

export type ContextMessage = {
    type: 'custom';
    raw: string;
} | {
    type: 'position';
    position: number;
} | {
    type: 'finger_down';
    finger: Finger
} | {
    type: 'finger_up';
    finger: Finger
}

export type OnContextMessage = (msg: ContextMessage) => void;

export interface DialPosition {
    min: number,
    max: number,
    now: number,
    magnitude: number,
}

export class Context {
    constructor(
        public name: string,
        public onmessage: OnContextMessage,
        public pos: DialPosition,
    ) { }

    processMessage(raw: string): ContextMessage {
        const v = raw.substring(1);
        switch (raw[0]) {
            case 'p': {
                const pos = +v;
                if (!Number.isNaN(pos)) {
                    dial.updatePos(pos);
                    if (this.pos) this.pos.now = pos;
                    return { type: 'position', position: pos }
                }
                break;
            }
            case 'd': {
                return { type: 'finger_down', finger: v as Finger };
            }
            case 'u': {
                return { type: 'finger_up', finger: v as Finger };
            }
        }
        return { type: 'custom', raw }
    }
}