<template>
    <p>WeiJun Dial 使用拇指、食指和中指</p>
    <div>
        <FingerHint context="doc-finger" finger="index" />
        <FingerHint context="doc-finger" finger="middle" />
    </div>
</template>

<script setup lang="ts">
import FingerHint from '@/components/FingerHint.vue';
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