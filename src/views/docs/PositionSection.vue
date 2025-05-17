<template>
    可以得到旋钮的
    <div>物理角度（0°~360°）：{{ (-pos * 360).toFixed(0) }}°</div>
    <div>逻辑位置（0~1）：{{ logicalPos.toFixed(2) }}</div>

    <!-- <p>支持多种力反馈模型</p>
    <ForceFeedbackFormulaSelection /> -->

</template>

<script setup lang="ts">
import { useDialStore } from '@/stores/dialStore';
import { storeToRefs } from 'pinia';
import { useDialContext } from '@/services/dialContext';

const dialStore = useDialStore();
const { pos, logicalPos } = storeToRefs(dialStore);

</script>

<style scoped>
.wrapper {
    margin: 0 auto;
    width: 1280px;
    padding-top: 8em;
    display: flex;
    flex-direction: column;
}

section {
    position: relative;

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