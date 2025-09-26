<template>
    <h1>环境</h1>
    <p>环境（Context）是 Weijun Dial 应用程序开发中涉及到的基本概念。每一个环境对应一个旋钮轴，需要多少维度的自由度，就定义多少个环境。</p>
    <p>每个环境都有自己单独的状态。</p>
    <p>旋钮值改变、按键轻触等动作只会通知当前激活的环境</p>
    <h2>举个栗子</h2>
    <p>当前页面组件 “WeiJun Dial 交互式文档” 定义了环境名 “interactive-docs” 用于上下切换不同的章节（Section）</p>
    <p>被激活的环境可以选择切换到其它环境。选中当前章节，通过按住大拇指，然后轻点食指，就能切换到本章节内。</p>
    <div v-if="activeContext == context">
        <p>恭喜！您已经成功切换到本章节内！</p>
        <p>章节的环境名为 “section” + 章节号</p>
        <p>比如当前章节的环境名为：{{ context }}</p>
        <p>通过按住大拇指，然后轻点中指，就能切换回交互式文档环境。</p>
        <p>继续探索吧！</p>
    </div>
    <div style="color: #c7d2dd">
        <p>
            当前环境：{{ activeContext }}
            <span v-if="activeContext == context">（就是这里）</span>
        </p>
        <p>当前环境中的旋钮值：{{ value }}</p>
    </div>
</template>

<script setup lang="ts">
import { useDialContext } from '@/services/dialContext';
import { dial } from '@/services/dialService';
import { useDialStore } from '@/stores/dialStore';
import { storeToRefs } from 'pinia';

const dialStore = useDialStore();
const { context: activeContext } = storeToRefs(dialStore);

const { context } = defineProps<{ context: string }>();
const { value } = useDialContext(context, {
    pos: { min: 0, max: 100, now: 0, magnitude: 0 },
    onmiddletap() {
        dial.activateContext('interactive-docs');
    },
});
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
</style>