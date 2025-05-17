<template>
    <div class="container" style="color: #eee;">
        <video src="/02-【MasterGo】扇舞国风🍁一曲谁人心动，快来一起解锁《寄明月》💙 [BV1tP4y127fy].mp4" muted autoplay class="video" />
        <div class="mask"></div>
        <div class="center">
            <div id="brand">
                WeiJun Dial
            </div>
            <div style="border: 1px solid #eee; padding: .5em 2em; border-radius: .25em; cursor: pointer; margin: 1em;"
                @click="goto(page1)">开始体验</div>
            <div>已连接 WeiJun Dial<br /> 轻点
                <Finger finger="index" />
                开始体验
            </div>
            <!-- <el-button @click="goto(page1)">开始体验</el-button> -->
        </div>
    </div>
    <div class="container" ref="page1">
        <div class="center">
            <ConnectionStatus />
            <el-button @click="goto(page2)">下一步</el-button>
        </div>
    </div>
    <div class="container" ref="page2">
        <div class="center">
            <Finger finger="index" />
            <div>请将手自然地搭在旋钮上，</div>
            <div>然后轻轻按下食指、中指和大拇指</div>
            <HoldingDialDiagram />
            <div style="width: 32em; margin-top: 4em;">
                <div v-if="requirement_thumb_key">
                    <el-icon style="color: #5790ff">
                        <Check />
                    </el-icon>
                    大拇指已按下
                </div>
                <div v-else>
                    <el-icon style="color: #ff5757">
                        <Close />
                    </el-icon>
                    大拇指未按下
                </div>
                <div>
                    <el-icon v-if="requirement_5keys" style="color: #5790ff">
                        <Check />
                    </el-icon>
                    <el-icon v-else style="color: #ff5757">
                        <Close />
                    </el-icon>
                    共 {{ max_key_num }} 键按下
                </div>
            </div>
            <el-button v-show="requirement_5keys && requirement_thumb_key" @click="goto(page3)">下一步</el-button>
        </div>
    </div>
    <div class="container" ref="page3">
        <div class="center">
            <h1 class="title">测量手腕活动范围</h1>
            <CalibrationRangeDiagram />

            <!-- <CalibrationRangeDiagram @next="goto(page4)" /> -->
        </div>
    </div>
    <div class="container" ref="page4">
        <div class="center">
            <h1 class="title">没啦</h1>
            <!-- <CalibrationRangeDiagram @next="goto(page4)" /> -->
        </div>
    </div>
</template>

<script setup lang="ts">
import CalibrationRangeDiagram from '@/components/CalibrationRangeDiagram.vue';
import ConnectionStatus from '@/components/ConnectionStatus.vue';
import HoldingDialDiagram from '@/components/HoldingDialDiagram.vue';
import { dial } from '@/services/dialService';
import { useDialStore } from '@/stores/dialStore';
import { Close } from '@element-plus/icons-vue';
import { storeToRefs } from 'pinia';
import { computed, ref, useTemplateRef, watch, type ShallowRef } from 'vue';
import Finger from '@/components/FingerHint.vue';

const page1 = useTemplateRef('page1');
const page2 = useTemplateRef('page2');
const page3 = useTemplateRef('page3');
const page4 = useTemplateRef('page4');

const dialStore = useDialStore();
const { key0, key_num, pos } = storeToRefs(dialStore);

const requirement_5keys = ref(false);
const max_key_num = ref(0);
const requirement_thumb_key = ref(false);

dial.useKeys({
    ontap() {
        goto(page1.value);
    }
});

watch([key0, key_num], () => {
    if (key0) {
        requirement_thumb_key.value = true;
    }
    if (key_num.value >= 3) {
        requirement_5keys.value = true;
    }
    if (key_num.value > max_key_num.value) {
        max_key_num.value = key_num.value;
    }
});

function goto(el: HTMLElement | null) {
    el?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style scoped>
.container {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
}

.video {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    z-index: -1;
    object-fit: cover;
}

.mask {
    position: absolute;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: -1;
}

#brand {
    font-size: 5em;
}

.center {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.title {
    position: absolute;
    left: -8em;
    top: -6em;
}
</style>