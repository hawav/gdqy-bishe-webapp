<template>
    <div :class="{ container: true }">
        <div class="row">
            <div :class="{ option: true, selected: selected === i }" v-for="(opt, i) in options" :key="i"
                :ref="el => setOptionRef(i, el)" @click="() => $emit('select', i)">
                {{ opt.label }}
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, inject, ref } from 'vue';

export interface Option<T> {
    label: string,
    value: T
}

const { stop, options, selected } = defineProps<{ stop?: boolean, options: Option<any>[], selected: number }>();

const optionRefs = ref<(HTMLElement | null)[]>([]);

function setOptionRef(index: number, el: any) {
    optionRefs.value[index] = el;
}

function getOptionPosition(index: number) {
    const el = optionRefs.value[index];
    if (el) {
        const rect = el.getBoundingClientRect();
        return {
            top: rect.top + window.scrollY,
            left: rect.left + window.scrollX,
            width: rect.width,
            height: rect.height,
        };
    }
    return null;
}

defineExpose({
    getOptionPosition,
});
</script>

<style scoped>
.row {
    user-select: none;
    width: 800px;
    display: flex;
    position: relative;
    gap: 8px;
}

.option {
    text-align: center;
    box-sizing: border-box;
    width: 128px;
    height: 48px;
    box-shadow: 0 0 4px #ccc;
    line-height: 48px;
}

.activated {
    /* background-color: #e7f3ff; */
}

.container {
    padding: 2em;
}

.selected {
    background-color: #3d434e;
    color: white;
}
</style>