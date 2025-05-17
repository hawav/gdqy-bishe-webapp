<template>
    <div>
        <ForceVisualization />
        <div>物理位置：{{ pos.toFixed(4) }}</div>
        <div>逻辑位置：{{ adjusted }}</div>
        <RouterLink to="/settings">设置</RouterLink>
    </div>
</template>

<script setup lang="ts">
import ForceVisualization from '@/components/ForceVisualization.vue';
import { useDialStore } from '@/stores/dialStore';
import { storeToRefs } from 'pinia';

const store = useDialStore();
const { pos, adjusted } = storeToRefs(store);
</script>

<style scoped></style>