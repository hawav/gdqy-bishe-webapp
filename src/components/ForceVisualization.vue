<template>
    <div style="position: relative;">
        <canvas ref="canvas" id="canvas" :width="W" :height="S" />
        <DialForceVisualization style="position: absolute; bottom: 1em; left: 0;" />
    </div>
</template>

<script setup lang="ts">
import { dial } from '@/services/dialService';
import { useDialStore } from '@/stores/dialStore';
import { storeToRefs } from 'pinia';
import { computed, onMounted, ref, useTemplateRef, watch, watchEffect } from 'vue';
import DialForceVisualization from './DialForceVisualization.vue';

const dialStore = useDialStore();
const { logicalPos, forceFn } = storeToRefs(dialStore);
const canvasRef = useTemplateRef('canvas');
const S = ref(500);
const W = computed(() => 3 * S.value);
const PRECISION = 1000;
const SCALE = .5;

// const fn = (x: number) => 0.8 * S.value - x * 0.1;
// const fn = (x: number) => 0.8 * S.value + Math.cos((x / 100) * Math.PI * 2) * 20;

/*
公式要求
1. x取值范围 [0, 1)
2. 积分结果为0
 */
// const forceFn = { value: (x: number) => Math.sin((x) * Math.PI * 2) };
// const forceFn = (x: number) => x - 0.5;
let acc = 0;
for (let x = 0; x < 1; x += 0.01) {
    acc += forceFn.value(x);
}
if (Math.abs(acc) > 0.001) {
    console.log('力累加不为0');
} else {
    console.log('力累加正常');
}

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
    const min = dial.min! * SCALE;
    const max = dial.max! * SCALE;

    const h = S.value;
    const canvasWidth = W.value;
    const w = canvasWidth / h;

    const circleS = 10 * SCALE;
    const groundH = 0.5 * h;

    const p = logicalPos.value * SCALE;

    const innerFn = dialStore.forceFnWithBoundary;

    const angle = Math.atan(-innerFn(logicalPos.value));

    ctx.clearRect(0, 0, canvasWidth, h);

    ctx.beginPath();

    ctx.arc(canvasWidth / 2, groundH, circleS, 0, 2 * Math.PI);

    let y = 0;

    // 找到当前位置
    if (p > 0) {
        for (let x = min; x < p; x += 1 / PRECISION) {
            y -= innerFn(x / SCALE);
        }
    } else {
        for (let x = p; x < 0; x += 1 / PRECISION) {
            y += innerFn(x / SCALE);
        }
    }

    const dialHeight = y / PRECISION * h - circleS / Math.cos(angle);

    y = 0;
    // 绘制地面
    // 绘制负值地面
    ctx.moveTo(canvasWidth / 2 - p * h, groundH + y - dialHeight);
    for (let x = 0; x > -w * 0.5; x -= 1 / PRECISION) {
        y += innerFn(x / SCALE);
        ctx.lineTo(x * h + canvasWidth / 2 - p * h, groundH + y / PRECISION * h - dialHeight);
    }

    y = 0;
    ctx.moveTo(canvasWidth / 2 - p * h, groundH + y - dialHeight);
    // 绘制正值地面
    console.log(min, p, max);
    for (let x = 0; x < max + w * 0.5; x += 1 / PRECISION) {
        y -= innerFn(x / SCALE);
        ctx.lineTo(x * h + canvasWidth / 2 - p * h, groundH + y / PRECISION * h - dialHeight);
    }
    ctx.moveTo(0, groundH + y - dialHeight);

    canvas_arrow(ctx, canvasWidth / 2, h / 2, angle, Math.sin(angle) * 100);

    ctx.strokeStyle = "#409eff";
    ctx.stroke();
    ctx.beginPath();

    canvas_arrow(ctx, canvasWidth / 2, h / 2, angle + Math.PI, Math.sin(angle) * 100);
    ctx.strokeStyle = "Red";
    ctx.stroke();

    // // 绘制球体
    // ctx.arc(x, groundH + fn(x) * s - circleS / cos, circleS, 0, 2 * Math.PI);

    // // 绘制旋钮圆
    // ctx.moveTo(0, groundH);
    // for (let x = 1; x < w; ++x) {
    //     const scope = Math.atan(dfn(x));
    //     const cos = Math.cos(scope);
    //     ctx.lineTo(x, groundH + fn(x) * s - circleS / cos);
    //     // ctx.lineTo(x, groundH+ circleS / (1 / cos));
    //     // ctx.lineTo(x, fn(x));
    // }

    // // 绘制地面
    // ctx.moveTo(0, groundH);
    // for (let x = 1; x < w; ++x) {
    //     ctx.lineTo(x, groundH + fn(x) * s);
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