<template>
    <div class="wrapper">
        <h1>WeiJun Dial 交互式文档</h1>
        {{ value }}
        <section v-for="s, i in sections" @click="activate(i)">
            <h1>{{ i }}</h1>
            <div v-if="value !== i" class="mask"></div>
            <component :is="s" />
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
</template>

<script setup lang="ts">
import FingerHint from '@/components/FingerHint.vue';
import ForceFeedbackFormulaSelection from '@/components/ForceFeedbackFormulaSelection.vue';
import { useDialStore } from '@/stores/dialStore';
import { useProfileStore } from '@/stores/profileStore';
import { storeToRefs } from 'pinia';
import { computed, onMounted, ref } from 'vue';
import FingerSection from './docs/FingerSection.vue';
import { useDialContext } from '@/services/dialContext';
import PositionSection from './docs/PositionSection.vue';

const dialStore = useDialStore();
const contextNames = ['doc-finger', 'doc-formula']
const { pos, logicalPos } = storeToRefs(dialStore);

const sections = [FingerSection, PositionSection];

onMounted(() => {
    activate(0);
});

const { value } = useDialContext('docs');

function activate(i: number) {
    // activated.value = i;
    dialStore.useContext(contextNames[i], 'docs');
}

</script>

<style scoped>
.wrapper {
    margin: 0 auto;
    width: 1280px;
    padding-top: 8em;
    display: flex;
    flex-direction: column;
}

section {
    position: relative;
    padding: 2em;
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
</style>