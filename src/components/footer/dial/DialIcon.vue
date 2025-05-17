<template>
    <el-icon :size="28" color="#888" class="icons">
        <Setting />
    </el-icon>
</template>

<script setup lang="ts">
import { dial } from '@/services/dialService';
import { useDialStore } from '@/stores/dialStore';
import { onMounted } from 'vue';

const dialStore = useDialStore();

onMounted(() => {
    dial.setStore(dialStore);
    dial.start();
});
</script>

<style scoped></style>