<template>
    <template v-if="state === 'homing'">
        <h1 class="step-hint">1</h1>
        <div>轻点食指按键，然后松开旋钮</div>
        <div>旋钮会自动回中</div>
        <HoldingDialDiagram />
        <div style="width: 32em; margin-top: 4em;">
            <div>
                <Check :checked="clicked" />
                轻点食指按键
            </div>
            <div>
                <Check :checked="dialState === 'homing'" />
                旋钮回中
            </div>
        </div>
    </template>
    <template v-if="state === 'set_min'">
        <h1 class="step-hint">2</h1>
        <div>①按住大拇指按键，然后向左转动旋钮</div>
        <div>尽可能地转，但是注意手指不要离开旋钮</div>
        <p>②转到最左端点击食指记录位置</p>
        <HoldingDialDiagram />
        <div style="width: 32em; margin-top: 4em;">
            <div>
                <Check :checked="key0" />
                按住大拇指按键
            </div>
            <div>
                <Check :checked="false" />
                转到最左边点击食指记录位置
            </div>
        </div>
    </template>
    <template v-if="state === 'set_max'">
        <h1 class="step-hint">3</h1>
        <div>①保持按住大拇指按键，然后向右转动旋钮</div>
        <div>尽可能地转，但是注意手指不要离开旋钮</div>
        <p>②转到最右端点击食指记录位置</p>
        <HoldingDialDiagram />
        <div style="width: 32em; margin-top: 4em;">
            <div>
                <Check :checked="key0" />
                按住大拇指按键
            </div>
            <div>
                <Check :checked="false" />
                转到最右边点击食指记录位置
            </div>
        </div>
    </template>
    <template v-if="state === 'done'">
        <h1 class="step-hint" style="right: -2.5em;">DONE</h1>
        <div>太棒啦！已经将您的手腕范围记录下来啦</div>
        <p>
        <div>已经为您设置好运动边界了，转动旋钮体验一下吧！</div>
        <div>轻点食指按键，感受电机反馈范围</div>
        </p>
        <HoldingDialDiagram />
        <div style="width: 32em; margin-top: 4em;">
            <div>
                <Check :checked="!key0" />
                松开大拇指按键
            </div>
            <div>
                <Check :checked="true" />
                Enjoy!
            </div>
        </div>
    </template>
    <div style="color: #eee;">
        <div>大拇指状态：{{ key0 }}</div>
        <div>当前位置：{{ (pos).toFixed(4) }}</div>
        <div>当前状态：{{ dialState }}</div>
        <div>最小位置：{{ leftPos }}</div>
        <div>最大位置：{{ rightPos }}</div>
    </div>

</template>

<script setup lang="ts">
import { useDialStore } from '@/stores/dialStore';
import { storeToRefs } from 'pinia';
import HoldingDialDiagram from '@/components/HoldingDialDiagram.vue';
import Check from './Check.vue';
import { computed, ref, watch } from 'vue';
import { dial } from '@/services/dialService';
import { dialAPI } from '@/services/dialAPI';

const dialStore = useDialStore();
const { pos, dialState, key0 } = storeToRefs(dialStore);

const state = ref(dialState.value === 'standby' ? 'set_min' : 'homing');
const leftPos = ref(0);
const rightPos = ref(0);

watch([key0, pos], ([key0]) => {
    switch (state.value) {
        case 'homing':
            // 只要移动到了中心区域，就可以开始校准
            if (Math.abs(pos.value) < 0.05) {
                state.value = 'set_min';
            }
            break;

        case 'set_min':
            if (!key0) {
                if (Math.abs(pos.value) < 0.05) {
                    // 重新要求按住大拇指
                    state.value = 'set_min';
                } else {
                    // 已经不在重心了，要求回中
                    state.value = 'homing';
                }
            }
            break;
    }
});

const homed = computed(() => dialState.value === 'standby');
const clicked = ref(false);

watch([homed], ([homed], [prevHomed]) => {
    if (prevHomed && !homed) {
        clicked.value = false;
    }

    if (state.value === 'homing' && homed) {
        state.value = 'set_min';
    }
});

function home() {
    dialAPI.goHome();
}

dial.useKeys({
    ontap(key) {
        console.log(key);
        if (key === 'index') {
            switch (state.value) {
                case 'homing':
                    // 只要移动到了中心区域，就可以开始校准
                    clicked.value = true;
                    home();
                    break;

                case 'set_min':
                    if (pos.value > 0.2) {
                        leftPos.value = pos.value;
                        state.value = 'set_max'
                    } else {
                        console.error('无效的位置');
                    }
                    break;

                case 'set_max':
                    if (pos.value < 0.2) {
                        rightPos.value = pos.value;
                        state.value = 'done'
                    } else {
                        console.error('无效的位置');
                    }
                    break;
            }
        }
    },
});

dial.useMainAxis({

});
</script>

<style scoped>
.step-hint {
    position: absolute;
    right: 0;
    font-size: 7em;
    top: -1em;
}
</style>
