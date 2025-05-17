import { useDialStore } from "@/stores/dialStore";
import { storeToRefs } from "pinia";
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { dial } from "./dialService";

export function useDialContext(context_name: string) {
    const dialStore = useDialStore();
    const { context, key0, key1, key2 } = storeToRefs(dialStore);

    const key_index = ref(false);
    const key_middle = ref(false);

    watch([key0, key1, key2, context], ([key0, key1, key2, context]) => {
        const ctx = context[key0 ? 1 : 0];
        if (ctx === context_name) {
            key_index.value = key1;
            key_middle.value = key2;
        }
    });

    const value = ref(0);

    onMounted(() => {
        dial.contexts[context_name] = v => value.value = v;
    });

    onBeforeUnmount(() => {
        delete dial.contexts[context_name];
    })

    return { key_index, key_middle, value };
}
