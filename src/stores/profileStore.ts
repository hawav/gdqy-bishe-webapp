import { dialAPI } from "@/services/dialAPI";
import { wsService } from "@/services/websocketService";
import { defineStore } from "pinia";

interface MovementRange {
    left: number
    right: number
}

export interface Profile {
    name: string
    range: MovementRange
}

const TEST_PROFILE: Profile = {
    name: '黄伟钧',
    range: {
        left: -0.2191,
        right: 0.1603
    }
}

const activeProfile = TEST_PROFILE;

wsService.addOnConnectedListener(() => {
    console.log('同步');
    // 同步 profile 信息给旋钮
    dialAPI.setProfile(TEST_PROFILE);
});

export const useProfileStore = defineStore('profile', {
    state: () => ({
        activeProfile, // 当前激活配置
        profiles: [TEST_PROFILE] as Profile[] // 所有可用配置选项
    }),
    actions: {
        addProfile(profile: Profile) {
            this.profiles.push(profile);
        }
    }
});