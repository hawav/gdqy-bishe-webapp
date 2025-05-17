<template>
    <div>
    </div>
    <div class="wrapper" ref="page2">
        <div class="center">
            <h1 class="title">选择您的预设</h1>
            <Select :options="options" :selected="selection" @select="idx => selection = idx"></Select>
            {{ JSON.stringify(activeProfile) }}
            <div>{{ pos.toFixed(4) }}</div>
            <!-- <div style="width: 32em; margin-top: 4em;">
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
            <el-button v-show="requirement_5keys && requirement_thumb_key" @click="goto(page3)">下一步</el-button> -->
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import Select, { type Option } from '../components/Select.vue'
import { useProfileStore, type Profile } from '@/stores/profileStore';
import { useDialStore } from '@/stores/dialStore';
import { storeToRefs } from 'pinia';
import { dial } from '@/services/dialService';
import { dialAPI } from '@/services/dialAPI';

const selection = ref(0);
const profileStore = useProfileStore();
const activeProfile = computed(() => profileStore.profiles[selection.value]);

const dialStore = useDialStore();
const { pos } = storeToRefs(dialStore);

const options = ref<Option<Profile>[]>(profileStore.profiles.map((value) => ({ label: value.name, value })));

dial.useKeys({ ontap: k => k === 'index' && dialAPI.demonstrate() })
</script>

<style scoped>
.wrapper {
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