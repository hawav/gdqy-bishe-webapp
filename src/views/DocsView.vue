<template>
    <div :style="containerStyle">
        <div class="wrapper">
            <h1>WeiJun Dial 交互式文档</h1>
            <section ref="section" v-for="s, i in sections" :class="{ active: rounded === i }">
                <div v-if="rounded === i && activeContext !== CONTEXT" id="triangle"></div>
                <div v-if="rounded === i" id="tips">
                    <span v-if="dialState === 'homing'" style="color: red;">小心<el-icon>
                            <Warning />
                        </el-icon> 旋钮正在移动</span>
                    <span v-else-if="activeContext === CONTEXT">要进入环境，按住大拇指，然后轻点食指</span>
                    <span v-else-if="activeContext !== CONTEXT">按住大拇指，然后轻点中指，离开环境</span>
                </div>
                <h1>{{ i }}</h1>
                <div v-if="rounded !== i" class="mask"></div>
                <component :context="`section${i}`" :is="s" />
            </section>
            <!-- 
        <p class="outofcontext">
            可以得到旋钮的
        <div>物理角度（0°~360°）：{{ (-pos * 360).toFixed(0) }}°</div>
        <div>逻辑位置（0~1）：{{ logicalPos.toFixed(2) }}</div>

        <p>支持多种力反馈模型</p>
        <ForceFeedbackFormulaSelection />
        </p> -->
        </div>
    </div>
</template>

<script setup lang="ts">
import { useDialStore } from '@/stores/dialStore';
import { storeToRefs } from 'pinia';
import { computed, onMounted, ref, useTemplateRef, watch } from 'vue';
import FingerSection from './docs/FingerSection.vue';
import { useDialContextBounded } from '@/services/dialContext';
import PositionSection from './docs/PositionSection.vue';
import ContextSection from './docs/ContextSection.vue';
import { contextService } from '@/services/contextService';
import { dial } from '@/services/dialService';
import VideosSection from './docs/VideosSection.vue';
import OscilloscopeSection from './docs/OscilloscopeSection.vue';
import HowToDefineContextSection from './docs/HowToDefineContextSection.vue';
import ThankSection from './docs/ThankSection.vue';
import IntroSection from './docs/IntroSection.vue';

const dialStore = useDialStore();
// const contextNames = ['doc-context', 'doc-finger', 'doc-formula', 'doc-context', 'doc-finger', 'doc-formula']
const { context: activeContext, dialState } = storeToRefs(dialStore);

const sections = [IntroSection, ContextSection, HowToDefineContextSection, OscilloscopeSection, VideosSection, ThankSection];
const sectionRefs = useTemplateRef('section');

const CONTEXT = 'interactive-docs';

const { value } = useDialContextBounded(CONTEXT, {
    pos: { min: 0, now: 0, max: sections.length - 1, magnitude: 800 },
    onindextap() {
        activate(rounded.value);
    },
});

onMounted(() => {
    dial.activateContext(CONTEXT);
})

const rounded = computed(() => Math.round(value.value));

watch(rounded, (rounded) => {
    if (sectionRefs.value) {
        sectionRefs.value[rounded].scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
});

function activate(i: number) {
    // activated.value = i;
    const ctxName = `section${i}`;
    dial.activateContext(ctxName);
    contextService.activate(ctxName);
}

const containerStyle = computed(() => ({
    // backgroundColor: dialState.value === 'homing' ? '#fefef7' : 'white'
    backgroundColor: "#eee",
}));
</script>

<style scoped>
.wrapper {
    margin: 0 auto;
    width: 800px;
    padding-top: 8em;
    display: flex;
    flex-direction: column;
}

section {
    position: relative;
    padding: 1em 2em 2em 2em;
    margin: 1em 0;
    background-color: #fff;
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

.active {
    box-shadow: 0 2px 6px #ddd;
}

#tips {
    position: absolute;
    left: -2em;
    width: 1em;
    writing-mode: vertical-lr;
    letter-spacing: .35em;
    height: 50em;
    color: #656669;
}

#triangle {
    position: absolute;
    left: 0;
    top: 0;
    width: 0;
    height: 0;
    border-top: 20px solid #5aa194;
    border-right: 20px solid transparent;
    border-bottom: 20px solid transparent;
    border-left: 20px solid #5aa194;
}
</style>