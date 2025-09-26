<template>
    <p>食指和中指开放给开发者实现功能，大拇指作为修饰键保留</p>
    <p>请注意：进行按键操作前确保按住大拇指</p>
    <div>
        <FingerHint :pressed="key_index" finger="index" />
        <FingerHint :pressed="key_middle" finger="middle" />
    </div>
</template>

<script setup lang="ts">
import FingerHint from '@/components/FingerHint.vue';
import { useDialContext } from '@/services/dialContext';
import { dial } from '@/services/dialService';

const { context } = defineProps<{ context: string }>();
const { key_index, key_middle } = useDialContext(context, {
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