<template>
    <h1>如何定义环境</h1>
    <div class="container">
        <aside>
            <p>使用 useDialContext 函数定义环境</p>
            <p>
                第一个参数：环境名
                <br />
                第二个参数：配置参数
            </p>
            <p>在右方示例代码里，定义了一个环境，并监听食指点击事件。</p>
        </aside>
        <aside>
            <Monaco :code="code1" />
        </aside>
    </div>
    <hr style="color: #ccc;">
    <div class="container">
        <aside>
            <p>另外一种用法是利用 vue 的状态管理机制，直接监听按键状态</p>
            <p>按键状态：{{ key_index }}</p>
        </aside>
        <aside>
            <Monaco :code="code2" />
        </aside>
    </div>
    <hr style="color: #ccc;">
    <div class="container">
        <aside>
            <p>对于数值类，使用<code>value</code>获得连续值，使用<code>rounded</code>获得离散值。</p>
            <p>连续值：{{ value }}</p>
            <p>离散值：{{ rounded }}</p>
        </aside>
        <aside>
            <Monaco :code="code3" />
        </aside>
    </div>
</template>

<script setup lang="ts">
import Monaco from '@/components/Monaco.vue';
import { useDialContext } from '@/services/dialContext';
import { dial } from '@/services/dialService';
import { useDialStore } from '@/stores/dialStore';
import { storeToRefs } from 'pinia';

const dialStore = useDialStore();
const { context: activeContext } = storeToRefs(dialStore);

const code1 = `useDialContext('your_context_name', {
    onindextap() {
        console.log('食指点击！');
    }
});`;

const code2 = `<template>
    <p>按键状态：{{ key_index }}</p>
</template>

<script>
const { key_index } = useDialContext('your_context_name', { });
<\/script>`;

const code3 = `<template>
    <p>连续值：{{ value }}</p>
    <p>离散值：{{ rounded }}</p>
</template>

<script>
const { value, rounded } = useDialContext('your_context_name', { });
<\/script>`;

const { context } = defineProps<{ context: string }>();
const { value, rounded, key_index } = useDialContext(context, {
    pos: { min: 0, max: 100, now: 0, magnitude: 0 },
    onindextap() {
        console.log('食指点击！');
    },
    onmiddletap() {
        dial.activateContext('interactive-docs');
    },
});
</script>

<style scoped>
.container {
    display: grid;
    grid-template-columns: 2fr 3fr;
    min-height: 10em;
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

hr {
    display: block;
    height: 1px;
    border: 0;
    border-top: 1px solid #ccc;
    margin: 1em 0;
    padding: 0;
}

code {
    border-radius: .5em;
    padding: .25em;
    margin: 0 .5em;
    background-color: #5aa194;
    color: #e7fffb;
}
</style>