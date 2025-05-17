<template>
    <canvas ref="canvas" id="canvas" :width="W" :height="S" />
</template>

<script setup lang="ts">
import { useDialStore } from '@/stores/dialStore';
import { storeToRefs } from 'pinia';
import { computed, onMounted, ref, useTemplateRef, watch, watchEffect } from 'vue';

const dial = useDialStore();
const { pos, forceFnWithBoundary } = storeToRefs(dial);
const canvasRef = useTemplateRef('canvas');
const S = ref(200);
const W = computed(() => 1 * S.value);
const SCALE = 10;

// const fn = (x: number) => 0.8 * S.value - x * 0.1;
// const fn = (x: number) => 0.8 * S.value + Math.cos((x / 100) * Math.PI * 2) * 20;

function canvas_arrow(context: CanvasRenderingContext2D, fromx: number, fromy: number, angle: number, magnitude: number) {
    var headlen = Math.abs(magnitude) / 5; // length of head in pixels
    const tox = Math.cos(angle) * magnitude + fromx;
    const toy = Math.sin(angle) * magnitude + fromy;
    var dx = tox - fromx;
    var dy = toy - fromy;
    var angle = Math.atan2(dy, dx);
    context.moveTo(fromx, fromy);
    context.lineTo(tox, toy);
    context.lineTo(tox - headlen * Math.cos(angle - Math.PI / 6), toy - headlen * Math.sin(angle - Math.PI / 6));
    context.moveTo(tox, toy);
    context.lineTo(tox - headlen * Math.cos(angle + Math.PI / 6), toy - headlen * Math.sin(angle + Math.PI / 6));
}

function draw(ctx: CanvasRenderingContext2D) {
    const s = S.value;
    const w = W.value;

    const circleS = 40;
    const groundH = 0.5 * s;
    const x = pos.value;

    ctx.clearRect(0, 0, w, s);

    ctx.beginPath();

    ctx.arc(w / 2, groundH, circleS, 0, 2 * Math.PI);

    const d = -forceFnWithBoundary.value(x);

    const angle = Math.atan(d);
    const cos = Math.cos(angle);

    const hfix = circleS / cos;

    const from = -s / 2 * d + s / 2 + hfix;
    const to = s / 2 * d + s / 2 + hfix;

    ctx.moveTo(0, from);
    ctx.lineTo(w, to);

    canvas_arrow(ctx, w / 2, s / 2, angle, Math.sin(angle) * 100);

    ctx.strokeStyle = "#409eff";
    ctx.stroke();
    ctx.beginPath();

    canvas_arrow(ctx, w / 2, s / 2, angle + Math.PI, Math.sin(angle) * 100);
    ctx.strokeStyle = "Red";
    ctx.stroke();

    // // 绘制球体
    // ctx.arc(x, groundH + fn(x) * SCALE - circleS / cos, circleS, 0, 2 * Math.PI);

    // // 绘制旋钮圆
    // ctx.moveTo(0, groundH);
    // for (let x = 1; x < w; ++x) {
    //     const scope = Math.atan(dfn(x));
    //     const cos = Math.cos(scope);
    //     ctx.lineTo(x, groundH + fn(x) * SCALE - circleS / cos);
    //     // ctx.lineTo(x, groundH+ circleS / (1 / cos));
    //     // ctx.lineTo(x, fn(x));
    // }

    // // 绘制地面
    // ctx.moveTo(0, groundH);
    // for (let x = 1; x < w; ++x) {
    //     ctx.lineTo(x, groundH + fn(x) * SCALE);
    // }
}

function redraw() {
    if (!canvasRef.value) return;
    const canvas = canvasRef.value;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    draw(ctx);
}

watchEffect(() => {
    redraw();
});

onMounted(() => {
    redraw();
});
</script>

<style scoped>
#canvas {
    background-color: #eee;
}
</style>