<template>
    <h1>仪器仪表应用场景</h1>
    <p>传统的万用表、示波器、信号发生器、网络分析仪等仪器仪表常常使用大量的按键与旋钮进行人机交互</p>
    <p>WeiJun Dial 可以在减少按键旋钮降低成本的同时，提供用户独特的动态触感体验。</p>
    <div class="flex">
        <canvas ref="canvas" id="canvas" />
        <div v-if="activeContext === context + '-scale'">
            <p>正在调整：时间尺度</p>
            <p>按住大拇指，然后轻点食指，切换调整时间偏移</p>
        </div>
        <div v-else>
            <p>正在调整：时间偏移</p>
            <p>按住大拇指，然后轻点食指，切换调整时间尺度</p>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useDialContext } from '@/services/dialContext';
import { dial } from '@/services/dialService';
import { useDialStore } from '@/stores/dialStore';
import { storeToRefs } from 'pinia';
import { onMounted, useTemplateRef, watch } from 'vue';

const dialStore = useDialStore();
const { context: activeContext } = storeToRefs(dialStore);

const { context } = defineProps<{ context: string }>();
const { value: offset } = useDialContext(context, {
    pos: { min: -0.2, now: 0, max: 0.2, magnitude: 0 },
    onindextap() {
        dial.activateContext(context + '-scale');
    },
    onmiddletap() {
        dial.activateContext('interactive-docs');
    },
});

const { rounded: scale } = useDialContext(context + '-scale', {
    pos: { min: -2, now: 0, max: 2, magnitude: 1000 },
    onindextap() {
        dial.activateContext(context);
    },
    onmiddletap() {
        dial.activateContext('interactive-docs');
    },
});

const canvas = useTemplateRef('canvas');

watch([offset, scale], () => draw());

function draw() {
    if (!canvas.value) return;
    const c = canvas.value;
    const ctx = c.getContext("2d")!; // Define canvas context
    const w = c.width; // Canvas width => Frequency is relative to this
    const h = c.height / 2; // Canvas height over two => Amplitude: Volume
    const f = 1; // How many cycles per canvas width => Frequency: Tone & Speed
    // Calculates y position from x
    function calcSineY(x: number) {
        // This is the meat (unles you are vegan)
        // Note that:
        // h is the amplitude of the wave
        // x is the current x value we get every time interval
        // 2 * PI is the length of one cycle (full circumference)
        // f/w is the frequency fraction
        return h - h * Math.sin(offset.value * 2 * Math.PI + x * 2 * Math.PI * (f / w) * Math.pow(2, -scale.value));
    }
    function drawSine(x: number) {
        ctx.clearRect(0, 0, w, h * 2);
        //draw x axis
        ctx.beginPath(); // Draw a new path
        ctx.strokeStyle = "green"; // Pick a color
        ctx.moveTo(0, h); // Where to start drawing
        ctx.lineTo(w, h); // Where to draw to
        ctx.stroke(); // Draw

        // draw horizontal line of current amplitude
        ctx.beginPath(); // Draw a new path
        ctx.moveTo(0, h); // Where to start drawing
        ctx.strokeStyle = "gray"; // Pick a color
        for (let i = 0; i < x; i++) { // Loop from left side to current x
            const y = calcSineY(x); // Calculate y value from x
            ctx.moveTo(i, y); // Where to start drawing
            ctx.lineTo(x, y); // Where to draw to
        }
        ctx.stroke(); // Draw

        // draw amplitude bar at current point
        ctx.beginPath(); // Draw a new path
        ctx.strokeStyle = "red"; // Pick a color
        for (let i = 0; i < x; i++) { // Loop from left side to current x
            const y = calcSineY(x); // Calculate y value from x
            ctx.moveTo(x, h); // Where to start drawing
            ctx.lineTo(x, y); // Where to draw to
        }
        ctx.stroke(); // Draw

        // draw area below y
        ctx.beginPath(); // Draw a new path
        ctx.strokeStyle = "orange"; // Pick a color
        for (let i = 0; i < x; i++) { // Loop from left side to current x
            if (i / 3 == Math.round(i / 3)) { // Draw only one line each 3 pixels
                const y = calcSineY(i); // Calculate y value from x
                ctx.moveTo(i, h); // Where to start drawing
                ctx.lineTo(i, y); // Where to draw to
            }
        }
        ctx.stroke(); // Draw

        // draw sin curve point to point until x
        ctx.beginPath(); // Draw a new path
        ctx.strokeStyle = "black"; // Pick a color
        for (let i = 0; i < x; i++) { // Loop from left side to current x
            const y = calcSineY(i); // Calculate y value from x
            ctx.lineTo(i, y); // Where to draw to
        }
        ctx.stroke(); // Draw
    }

    drawSine(w);
}

onMounted(draw);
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

.flex {
    display: flex;
    gap: 2em;
    margin: 2em;
}

canvas {
    border: 1px solid #aaa;
}
</style>