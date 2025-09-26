<template>
  <el-card>
    <template #header>
      <h1>旋钮设置</h1>
    </template>
    <el-form label-width="auto" label-position="right" :model="form" style="max-width: 600px;">
      <el-form-item label="力反馈">
        <el-select v-model="form.feedback">
          <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
        </el-select>
        <div class="row">
          <div class="option" v-for="opt, i in options" @click="() => select(i)" :span="8">{{ opt.label }}</div>
          <div class="border" :style="{ left: borderLeft }"></div>
        </div>
        <div id="monaco" />
        <el-button @click="test">测试</el-button>
        <ForceVisualization />
      </el-form-item>
      <el-form-item label="交互模型">
        <div :class="{ active: i === adjusted + 1, box: true }" v-for="i in 5">{{ i }}</div>
        <el-icon :size="48" style="color: #aaa">
          <Setting />
          <div v-if="key0" class="hotspot hotspot-0"></div>
          <div v-if="key1" class="hotspot hotspot-1"></div>
          <div v-if="key2" class="hotspot hotspot-2"></div>
          <div v-if="key3" class="hotspot hotspot-3"></div>
          <div v-if="key4" class="hotspot hotspot-4"></div>
        </el-icon>
      </el-form-item>
      <el-form-item label="运动范围">
        <el-slider style="padding: 2em;" v-model="value" range :max="8192" :marks="marks" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="apply">应用</el-button>
        <el-button>取消</el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script lang="ts" setup>
import { useDialStore } from '@/stores/dialStore';
import { useWebSocketStore } from '@/stores/websocketStore';
import { storeToRefs } from 'pinia';
import { computed, onMounted, reactive, ref, watch, type CSSProperties } from 'vue';
import { Setting } from '@element-plus/icons-vue';
import ForceVisualization from '@/components/ForceVisualization.vue';

interface Mark {
  style: CSSProperties
  label: string
}

type Marks = Record<number, Mark | string>

const dialStore = useDialStore();
const { pos, adjusted, key0, key_index: key1, key_middle: key2, key3, key4 } = storeToRefs(dialStore);

const selected = ref(0);

function select(i: number) {
  selected.value = i;
}

const borderLeft = computed(() => selected.value * (128 + 8) + 'px');

const links = ['1 - FLASH.mp3', '2 - Cosmic Explorer.mp3', '3 - Miracle Worker.mp3', '4 - Next Stage with YOU.mp3', '5 - STORY.mp3'];
const positions: number[] = [];
const audio = new Audio();
let idx = -1;
audio.ontimeupdate = () => {
  positions[idx] = audio.currentTime;
};

// watch(adjusted, () => {
//   if (adjusted.value < 0 || adjusted.value >= 5 || idx === adjusted.value) return;
//   idx = adjusted.value;

//   audio.src = links[idx];
//   audio.currentTime = positions[idx] || 0;
//   audio.play();
// });

const options = [
  { label: '正弦', value: 'x => Math.sin(2 * Math.PI * x)' },
  { label: '五指山', value: 'x => Math.sin(2 * Math.PI * x) + Math.sin(2 * Math.PI * x * 5) * 1' },
  { label: '慢进快出', value: 'x => Math.sin(2 * Math.PI * x) + Math.sin(2 * Math.PI * x * 2 + Math.PI / 2) * 0.5' }
]

const value = ref([4096 - 1600, 4096 + 1600]);
const marks = computed(() => ({
  [value.value[0]]: {
    style: {
      color: '#1989FA'
    },
    label: '最小角度'
  },
  [value.value[1]]: {
    style: {
      color: '#1989FA',
    },
    label: '最大角度',
  },
  [dialStore.rawPos]: '▲'
}))

const form = ref({ feedback: options[0].value });

watch([form], () => {
  console.log('selected');
  myEditor.getModel()?.setValue(form.value.feedback);
}, { deep: true });

function apply() {
  const [min, max] = value.value;
  // setMotorRange(min, max);
}

import * as monaco from 'monaco-editor/esm/vs/editor/editor.api';
import 'monaco-editor/esm/vs/basic-languages/javascript/javascript.contribution';
import 'monaco-editor/esm/vs/basic-languages/html/html.contribution';
import 'monaco-editor/esm/vs/basic-languages/css/css.contribution';
import 'monaco-editor/esm/vs/basic-languages/xml/xml.contribution';
import 'monaco-editor/esm/vs/basic-languages/yaml/yaml.contribution';
import 'monaco-editor/esm/vs/basic-languages/markdown/markdown.contribution';
import 'monaco-editor/esm/vs/language/json/monaco.contribution.js';
import { dial } from '@/services/dialService';

let myEditor: monaco.editor.IStandaloneCodeEditor = null!;
const forceFn = ref((x: number) => x < 0.5 ? 1 : -1);

// 设置范围
dial.useMainAxis({
  left: 0,
  now: 1,
  length: 10
})

onMounted(() => {

  myEditor = monaco.editor.create(document.getElementById("monaco")!, {
    value: localStorage.getItem('formula') || '// 在这里输入公式',
    language: "javascript",
  });

  myEditor.layout({ width: 800, height: 240 });

  // myEditor.getModel()!.onDidChangeContent(event => {
  //   eval(myEditor.getValue());
  // });
});

function test() {
  const fn = eval(myEditor.getValue());
  let acc = 0;
  for (let x = 0; x < 1; x += 0.01) {
    acc += fn(x);
  }
  if (Math.abs(acc) > 0.001) {
    console.log('力累加不为0', acc);
    alert(`从 0 到 1 的积分不为 0！（积分结果：${acc}）`);
  } else {
    console.log('力累加正常');
    forceFn.value = fn
    localStorage.setItem('formula', myEditor.getValue());
    dialStore.setForceFn(fn);
  }
}
</script>

<style>
.hotspot {
  background-color: red;
  width: 25%;
  height: 25%;
  border-radius: 50%;
  position: absolute;
}

.hotspot-0 {
  left: 0;
  bottom: -20%;
}

.hotspot-1 {
  left: 25%;
  top: -30%;
}

.hotspot-2 {
  left: 60%;
  top: -30%;
}

.hotspot-3 {
  right: -15%;
  top: -10%;
}

.hotspot-4 {
  right: -30%;
  top: 20%;
}

.box {
  border: 1px solid transparent;
  display: inline-block;
  width: 32px;
  height: 32px;
  line-height: 32px;
  text-align: center;
  margin: 4px;
}

.active {
  color: #409eff;
  border: 1px solid #409eff;
  border-radius: 50%;
}

.row {
  user-select: none;
  width: 800px;
  margin: 2em;
  display: grid;
  position: relative;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

.option {
  text-align: center;
  box-sizing: border-box;
  padding: .5em;
  width: 128px;
  height: 48px;
  box-shadow: 0 0 4px #ccc;
}

.border {
  transition: left .5s;
  position: absolute;
  width: 128px;
  height: 48px;
  border: 2px solid #409eff;
}
</style>
