<template>
    <h1>消费电子应用场景</h1>
    <p>抖音、快手、Bilibili 等短视频平台充分揭示了人们对短视频的需求，WeiJun Dial 可以提供独特的短视频交互体验。</p>
    <p>按住大拇指，然后轻点食指，进行视频播放与暂停的切换</p>
    <div id="container">
        <video v-for="src, i in links" :src="src"
            :class="{ video: true, fullwidth: fullwidth, active: activeContext === context && rounded === i }"
            ref="video" />
    </div>
</template>

<script setup lang="ts">
import { useDialContextBounded } from '@/services/dialContext';
import { dial } from '@/services/dialService';
import { useDialStore } from '@/stores/dialStore';
import { storeToRefs } from 'pinia';
import { onMounted, ref, useTemplateRef, watch } from 'vue';

const links = [
    "/02-【MasterGo】扇舞国风🍁一曲谁人心动，快来一起解锁《寄明月》💙 [BV1tP4y127fy].mp4",
    "/01-ILLIT (아일릿) ‘Cherish (My Love)’ Official MV [tbDGl7jEazA].webm",
    "/02-ILLIT (아일릿) Tick-Tack Official MV [-nEGVrzPaiU].webm",
    '/G.E.M.【光年之外 LIGHT YEARS AWAY 】MV (電影《太空潛航者 Passengers》中文主題曲) [HD] 鄧紫棋 [T4SimnaiktU].webm',
    '/G.E.M.鄧紫棋【句號 Full Stop】Official Music Video [7XlqcS6B7WA].webm',
    // "/1 - FLASH.mp3"
];

const fullwidth = ref(false);

const dialStore = useDialStore();
const { context: activeContext } = storeToRefs(dialStore);
const { context } = defineProps<{ context: string }>();

const { rounded } = useDialContextBounded(context, {
    pos: { min: 0, now: 0, max: links.length - 1, magnitude: 600 },
    onindextap() {
        toggle(now());
    },
    onmiddletap() {
        dial.activateContext('interactive-docs');
    },
});

const videos = useTemplateRef('video');
const positions: number[] = [45, 52.5, 24.5, 65, 106];

onMounted(() => {
    for (let i in positions) {
        videos.value![i].currentTime = positions[i];
    }
})

function play(idx: number) {
    if (!videos.value) return;
    const video = videos.value[idx];
    video.scrollIntoView({ behavior: 'smooth', block: 'center' });
    video.play();
    video.currentTime = positions[idx] || 0;
}

function toggle(idx: number) {
    if (!videos.value) return;
    const video = videos.value[idx];
    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
}

function pause(idx: number) {
    if (!videos.value) return;
    const video = videos.value[idx];
    // positions[idx] = video.currentTime;
    video.pause();
}

const now = () => rounded.value;

watch(activeContext, (activeContext) => {
    if (activeContext === context) play(now());
    else pause(now());
});

watch(rounded, (rounded, old) => {
    if (rounded === old) return;

    pause(old);
    play(rounded);
});

</script>

<style scoped>
#container {
    display: flex;
    transition: margin-left .5s;
    overflow-x: auto;
}

.video {
    max-width: 240px;
    height: 360px;
    object-fit: cover;
    margin: 40px;
    border-radius: 1em;
    transition: margin-top .25s;
}

.video.fullwidth {
    max-width: 1920px;
}

.active {
    margin-top: 0;
}
</style>