<script setup lang="ts">
import { dial, KeyHelper } from '@/services/dialService';
import { useConfigStore } from '@/stores/configStore';
import { ref, useTemplateRef } from 'vue';

const links = [
  "/01-ILLIT (아일릿) ‘Cherish (My Love)’ Official MV [tbDGl7jEazA].webm",
  "/02-ILLIT (아일릿) Tick-Tack Official MV [-nEGVrzPaiU].webm",
  "/02-【MasterGo】扇舞国风🍁一曲谁人心动，快来一起解锁《寄明月》💙 [BV1tP4y127fy].mp4",
  '/G.E.M.【光年之外 LIGHT YEARS AWAY 】MV (電影《太空潛航者 Passengers》中文主題曲) [HD] 鄧紫棋 [T4SimnaiktU].webm',
  '/G.E.M.鄧紫棋【句號 Full Stop】Official Music Video [7XlqcS6B7WA].webm'
  // "/1 - FLASH.mp3"
];
const widths = [1920, 1512, 1920, 1920, 1920, 1920];
const positions: number[] = [52.5, 24.5, 45, 65, 106];

const videos = useTemplateRef('video');
const configStore = useConfigStore();

let last: HTMLVideoElement | null = null;
let last_idx: number | null = null;

function play(idx: number) {
  if (last_idx === idx) return;
  if (last_idx !== null) {
    positions[last_idx] = videos.value![last_idx].currentTime;
  }
  if (last) {
    last.pause();
    last.style.marginTop = '0';
  }
  const video = videos.value![idx];
  const container = document.querySelector('#container') as HTMLDivElement;

  let beforeWidth, currentWidth;
  if (fullwidth.value) {
    beforeWidth = widths.slice(0, idx).reduce((a, v) => a + v, 0);
    currentWidth = widths[idx];
  } else {
    beforeWidth = idx * 720;
    currentWidth = 720;
  }
  const margin = (2 * idx + 1) * 40;
  container.style.marginLeft = window.innerWidth / 2 - currentWidth / 2 - beforeWidth - margin + 'px';
  // container.style.marginLeft = '-' + idx * 2000 + 'px';
  video.style.marginTop = '40px';
  video.currentTime = positions[idx] || 0;
  video.volume = configStore.volume;
  video.play();
  last = video;
  last_idx = idx;
}

// watch(adjusted, () => {
//   if (adjusted.value < 0 || adjusted.value >= links.length) return;
//   const idx = adjusted.value;

//   if (videos.value)
//     play(idx);
//   // audio.src = links[idx];
//   // audio.currentTime = positions[idx] || 0;
//   // audio.play();
// });

function getActiveVideo(): HTMLVideoElement | null {
  if (last_idx === null) return null;
  return videos.value![last_idx];
}

function togglePlay() {
  const video = getActiveVideo();
  if (!video) return;

  if (video.paused) {
    video.play();
  } else {
    video.pause();
  }
}

function toggleWidescreen() {
  if (last_idx === null) return;
  const video = videos.value![last_idx];

  if (!video) return;

  fullwidth.value = !fullwidth.value;

  const container = document.querySelector('#container') as HTMLDivElement;

  let beforeWidth, currentWidth;
  if (fullwidth.value) {
    beforeWidth = widths.slice(0, last_idx).reduce((a, v) => a + v, 0);
    currentWidth = widths[last_idx];
  } else {
    beforeWidth = last_idx * 720;
    currentWidth = 720;
  }
  const margin = (2 * last_idx + 1) * 40;
  container.style.marginLeft = window.innerWidth / 2 - currentWidth / 2 - beforeWidth - margin + 'px';
}

function onDialClick(keyCode: KeyHelper) {
  console.log(keyCode);

  if (last_idx === null) return;
  const video = videos.value![last_idx];
  if (!video) return;

  if (keyCode.isK1Down) {
    togglePlay();
  }
  if (keyCode.isK2Down) {

  }
}

const v = useTemplateRef('video');

dial.useMainAxis({
  left: 0,
  right: 10,
  now: 10,
  ontap: k => {
    if (k.isK1Down) {
      togglePlay();
    }
  },
  ondoubletap: k => {
    if (k.isK1Down) {
      toggleWidescreen();
    }
  },
  onlongpress: k => console.log('longpress', k),
  onposchanged: p => {
    const v = getActiveVideo();
    if (!v) return;
    v.volume = p / 10;
    configStore.setVolume(v.volume);
  }
});

dial.useAuxAxis({
  left: 0,
  length: links.length,
  now: 0,
  onposchanged: p => {
    if (videos.value)
      play(p);
  }
})

// onMounted(() => {
//   dial.setPos(0, 0, 5);
//   dial.addEventListener('click', onDialClick)
//   console.log();
// });

// onBeforeUnmount(() => {
//   dial.removeEventListener('click', onDialClick)
// });

const fullwidth = ref(false);

</script>

<template>
  <div id="container">
    <video v-for="src in links" :src="src" :class="{ video: true, fullwidth: fullwidth }" ref="video" />
  </div>
</template>

<style lang="css" scoped>
#container {
  display: flex;
  overflow: hidden;
  transition: margin-left .5s;
}

.video {
  max-width: 720px;
  height: 1080px;
  object-fit: cover;
  margin: 0 40px;
  border-radius: 1em;
}

.video.fullwidth {
  max-width: 1920px;
}
</style>
