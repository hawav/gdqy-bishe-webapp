<template>
    <div>
        <ForceVisualization />
        <div class="row" v-for="(opt, i) in options">
            <div>{{ labels[i] }}</div>
            <Select ref="select" :options="opt" :selected="selections[i]" @select="idx => selections[i] = idx"></Select>
        </div>

        <div class="border"
            :style="{ left: rect.left + 'px', top: rect.top + 'px', width: rect.width + 'px', height: rect.height + 'px' }">
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, provide, ref, useTemplateRef, watch } from 'vue';
import Select from '../components/Select.vue'
import { dial } from '@/services/dialService';
import { useDialStore } from '@/stores/dialStore';
import { storeToRefs } from 'pinia';
import ForceVisualization from '@/components/ForceVisualization.vue';

provide('wjform', {
    get activated() {
        return hover_row.value
    }
});

const select = useTemplateRef('select');

const dialStore = useDialStore();
const { key0 } = storeToRefs(dialStore);

const labels = ['反馈曲线', '默认控制']

const options = ref([[
    { label: '正弦', value: 'x => Math.sin(2 * Math.PI * x)' },
    { label: '五指山', value: 'x => Math.sin(2 * Math.PI * x) + Math.sin(2 * Math.PI * x * 5) * 1' },
    { label: '慢进快出', value: 'x => Math.sin(2 * Math.PI * x) + Math.sin(2 * Math.PI * x * 2 + Math.PI / 2) * 0.5' }
], [
    { label: '调节音量', value: 'volume' },
    { label: '切换视频', value: 'stream' },
]]);

const selections = ref([0, 0]);

const target = ref({ top: 0, left: 0, width: 0, height: 0 });
const rect = ref(target.value);

const hover_row = ref(0)

// watch([key0, offset, target], () => {
//     let left = target.value.left;
//     let top = target.value.top;
//     if (key0.value) {
//         left += offset.value * 10;
//     } else {
//         top -= offset.value * 10;
//     }
//     rect.value = { ...target.value, top, left };
// });

// watch([key0, hover_row, selections], (_, [oldkey0, oldhover_row, __]) => {
//     if (!select.value) return;
//     const s = select.value[hover_row.value];
//     if (!s) return;
//     const row = hover_row.value;
//     const col = selections.value[row];
//     const v = s.getOptionPosition(col);
//     target.value = v!;

//     if (key0.value !== oldkey0) {
//         if (key0.value) {
//             // 列选择
//             dial.setPos(0, col, options.value[row].length - 1);
//         } else {
//             // 行选择
//             dial.setPos(0, row_reverse(row), options.value.length - 1);
//         }
//     }
// });

onMounted(() => {
    hover_row.value = 0;
    // dial.setPos(0, options.value.length - hover_row.value - 1, options.value.length);
})

// dial.compOnKey(k => {
//     if (k.isK1Down) {
//         prevCol();
//     }
//     if (k.isK2Down) {
//         nextCol();
//     }
//     if (k.isK3Down) {
//         prevRow();
//     }
//     if (k.isK4Down) {
//         nextRow();
//     }
// });

function prevRow() {
    if (hover_row.value > 0)
        --hover_row.value;
}

function nextRow() {
    if (hover_row.value < options.value.length - 1)
        ++hover_row.value;
}

function changeSelection(row: number, col: number | null) {
    if (row < 0) row = 0;
    else if (row >= options.value.length) row = options.value.length - 1;
    hover_row.value = row;

    if (col !== null) {
        if (col < 0) col = 0;
        else if (col >= options.value[row].length) col = options.value[row].length - 1;

        const s = [...selections.value];
        s[row] = col;
        selections.value = s;
    }
}

function prevCol() {
    if (selections.value[hover_row.value] > 0) {
        changeSelection(hover_row.value, selections.value[hover_row.value] - 1);
    }
}

function nextCol() {
    if (selections.value[hover_row.value] < options.value[hover_row.value].length - 1) {
        changeSelection(hover_row.value, selections.value[hover_row.value] + 1);
    }
}

function row_reverse(row: number) {
    return options.value.length - row - 1;
}

dial.useMainAxis({
    left: 0,
    now: options.value.length - 1,
    length: options.value.length,
    onposchanged: pos => {
        changeSelection(row_reverse(pos), null);
    }
});

dial.useAuxAxis({
    onposchanged: pos => {
        changeSelection(hover_row.value, pos);
        console.log('修改');
    }
});
</script>

<style scoped>
.border {
    position: absolute;
    width: 128px;
    height: 48px;
    border: 2px solid #409eff;
}

.row {
    display: flex;
    align-items: center;
}
</style>