<template>
    <span :class="{ finger: true, pressed }">{{ getFingerName() }}</span>
</template>

<script setup lang="ts">
import type { Finger } from '@/services/dialService';

const { finger, pressed } = defineProps<{ finger: Finger, pressed: boolean }>();

function getFingerName() {
    return {
        'index': '食指',
        'middle': '中指',
    }[finger] || finger
}
</script>

<style scoped>
.finger {
    border: 1px solid #ccc;
    border-radius: .25em;
    margin: .5em;
    padding: .1em .25em;
}

.pressed {
    background-color: #b6babf;
}
</style>