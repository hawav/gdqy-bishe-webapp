<template>
    <h1>Intro</h1>
    <p>WeiJun Dial 是一套新颖的人机交互解决方案。</p>
    <p>WeiJun Dial 以用户直觉和透明操作为目标，采用将九个按键无缝嵌入旋钮的设计，使用户能专注于操作意图，无需像传统旋钮或按键方案那样耗费时间寻找按键位置。</p>
</template>

<script setup lang="ts">
import { useDialContext } from '@/services/dialContext';
import { dial } from '@/services/dialService';
import { useDialStore } from '@/stores/dialStore';
import { storeToRefs } from 'pinia';

const dialStore = useDialStore();
const { context: activeContext } = storeToRefs(dialStore);

const { context } = defineProps<{ context: string }>();
const { value } = useDialContext(context, {
    pos: { min: 0, max: 100, now: 0, magnitude: 0 },
    onmiddletap() {
        dial.activateContext('interactive-docs');
    },
});
</script>

<style scoped>
.wrapper {
    margin: 0 auto;
    width: 1280px;
    padding-top: 8em;
    display: flex;
    flex-direction: column;
}

.outofcontext {
    position: relative;
}

.incontext {
    color: #2c3e50
}

.mask {
    position: absolute;
    background-color: #fff8;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 1;
}
</style>