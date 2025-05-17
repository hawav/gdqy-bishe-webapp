<template>
    <div style="position: relative;">
        <el-icon v-for="node, i in icons" :size="28" :color="node.color" :class="node.class" :style="node.style || ''"
            @click="(ev: Event) => { ev.stopPropagation(); clickIcon(i) }">
            <component :is="node.icon" />
        </el-icon>
        <DialIcon @click="(ev: Event) => { ev.stopPropagation(); clickIcon(1) }" />
        <Transition>
            <div v-if="showingFloating !== false" id="floating-pannel">
                <el-card @click="(ev: Event) => { ev.preventDefault(); ev.stopPropagation(); }">
                    <component :is="icons[showingFloating].popup" />
                </el-card>
            </div>
        </Transition>
    </div>
</template>

<script setup lang="tsx">
import config from '@/config';
import { WebSocketService, wsService } from '@/services/websocketService';
import { useDialStore } from '@/stores/dialStore';
import { useWebSocketStore } from '@/stores/websocketStore';
import { Platform, Setting } from '@element-plus/icons-vue';
import { storeToRefs } from 'pinia';
import { computed, onMounted, ref } from 'vue';

const dialStore = useDialStore();
const wsStore = useWebSocketStore();
const { enabled, connected, connecting, connectionStatus } = storeToRefs(wsStore);

const i_ws = computed(() => ({
    enabled: enabled.value,
    color: connected.value ? '#888' : '#f77',
    class: (connecting.value ? "blink-animation" : '') + ' icons',
}));

import DialPopup from './footer/dial/DialPopup.vue'
import DialIcon from './footer/dial/DialIcon.vue';
import { dial } from '@/services/dialService';

// dial.useAuxAxis();

const icons = computed(() => [{
    enabled: enabled.value,
    color: connected.value ? '#888' : '#f77',
    class: (connecting.value ? "blink-animation" : '') + ' icons',
    icon: () => <Platform />,
    popup: () => <div>Hello {connectionStatus.value}</div>
}, {
    enabled: true,
    // color: '#888',
    color: '#5790ff',
    class: ' icons',
    icon: () => <Setting />,
    popup: () => <DialPopup />,
    // style: `rotate: ${pos.value / 8192 * 360}deg`
}])

onMounted(() => {
    wsService.setStores(wsStore, dialStore);
    if (config.websocketEnabled)
        wsService.start();
});

const showingFloating = ref<false | number>(false);

function showFloating(i: number) {
    showingFloating.value = i;

    window.addEventListener('click', hideFloating);
}

function hideFloating() {
    showingFloating.value = false;

    window.removeEventListener('click', hideFloating);
}

function clickIcon(i: number) {
    if (showingFloating.value === i) {
        hideFloating();
    } else {
        showFloating(i);
    }
}

</script>

<style scoped>
.v-enter-active,
.v-leave-active {
    transition: opacity 0.2s ease;
}

.v-enter-from,
.v-leave-to {
    opacity: 0;
}

#floating-pannel {
    position: absolute;
    bottom: 40px;
}

.icons {
    margin: 2px;
}

/* 定义闪烁动画 */
@keyframes blink {
    0% {
        opacity: 1;
    }

    50% {
        opacity: 0.1;
    }

    100% {
        opacity: 1;
    }
}

/* 应用闪烁动画的类 */
.blink-animation {
    animation: blink 1s ease-in-out infinite;
    will-change: opacity;
}
</style>