<template>
    <div ref="monaco" style="height: 100%;" />
</template>

<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue';
import { editor } from 'monaco-editor';

const monaco = useTemplateRef('monaco');

const { code } = defineProps<{ code: string }>();

onMounted(() => {
    const myEditor = editor.create(monaco.value!, {
        value: code,
        language: 'javascript',
        automaticLayout: true
    });

    // myEditor.layout({ width: 800, height: 240 });

    // myEditor.getModel()!.onDidChangeContent(event => {
    //   eval(myEditor.getValue());
    // });
});
</script>

<style scoped></style>