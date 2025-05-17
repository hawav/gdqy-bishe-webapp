<template>
    <span :class="{ finger: true, pressed: isFingerPressed }">{{ getFingerName() }}</span>
</template>

<script setup lang="ts">
import { useDialContext } from '@/services/dialContext';
import type { Finger } from '@/services/dialService';
import { computed } from 'vue';

const { finger, context } = defineProps<{ finger: Finger, context: string }>();

const { key_index, key_middle } = useDialContext(context);

const isFingerPressed = computed(() => ({
    'index': key_index.value,
    'middle': key_middle.value,
}[finger]));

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