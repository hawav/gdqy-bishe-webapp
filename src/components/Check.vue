<template>
    <el-icon v-if="checked" style="color: #5790ff">
        <Check />
    </el-icon>
    <el-icon v-else style="color: #ff5757">
        <Close />
    </el-icon>
</template>

<script setup lang="ts">
import { Check, Close } from '@element-plus/icons-vue';
const { checked } = defineProps(['checked']);
</script>

<style scoped></style>