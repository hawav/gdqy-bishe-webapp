import { useDialStore } from "@/stores/dialStore";
import { storeToRefs } from "pinia";
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { dial } from "./dialService";
import { Context, type ContextMessage, type DialPosition } from "@/model/context";

export interface UseDialContextConfig {
    pos?: DialPosition,

    onindextap?: () => void
    onmiddletap?: () => void
}

export function useDialContext(name: string, config: UseDialContextConfig) {
    const key_index = ref(false);
    const key_middle = ref(false);

    const value = ref(0);

    function onmessage(ev: ContextMessage) {
        switch (ev.type) {
            case 'position': {
                value.value = ev.position;
                break;
            }
            case 'finger_down': {
                console.log(ev);
                switch (ev.finger) {
                    case 'index': {
                        if (config.onindextap) config.onindextap();
                        key_index.value = true;
                        break;
                    }
                    case 'middle': {
                        if (config.onmiddletap) config.onmiddletap();
                        key_middle.value = true;
                        break;
                    }
                }
                break;
            }
            case 'finger_up': {
                switch (ev.finger) {
                    case 'index': {
                        key_index.value = false;
                        break;
                    }
                    case 'middle': {
                        key_middle.value = false;
                        break;
                    }
                }
                break;
            }
            default: {
                console.log(ev);
            }
        }
    }

    onMounted(() => {
        if (dial.contexts[name]) {
            console.warn('环境已存在');
        } else {
            const ctx = new Context(name, onmessage, config.pos || { min: 0, now: 0, max: 0, magnitude: 0 });
            dial.addContext(ctx);
        }
    });

    onBeforeUnmount(() => {
        delete dial.contexts[name];
    })

    const rounded = computed(() => {
        let v = value.value;
        if (config.pos) {
            if (v < config.pos.min) v = config.pos.min;
            else if (v > config.pos.max) return v = config.pos.max;
        }
        return Math.round(v);
    });

    return { key_index, key_middle, value, rounded };
}

export function useDialContextBounded(name: string, config: UseDialContextConfig) {
    const { value: raw, ...rest } = useDialContext(name, config);

    const value = computed(() => {
        const v = raw.value;
        if (config.pos) {
            if (v < config.pos.min) return config.pos.min;
            if (v > config.pos.max) return config.pos.max;
        }
        return v
    })

    return { value, ...rest }
}
