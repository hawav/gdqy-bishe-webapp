import { defineStore } from "pinia";

export type Config = {
    volume: number
};

const DEFAULT_CONFIG: Config = {
    volume: 1,
}

function validateVolume(volume: any): boolean {
    volume = +volume;
    if (Number.isNaN(volume)) return false;
    const hasValidRange = volume >= 0 && volume <= 1;
    return hasValidRange;
}

function validateConfig(config: any): boolean {
    return (config &&
        validateVolume(config.volume)
    );
}

function loadConfig(): Config {
    const configStr = localStorage.getItem('__config');
    if (configStr) {
        const config = JSON.parse(configStr);
        if (validateConfig(config)) return config;
    }
    return DEFAULT_CONFIG;
}

export const useConfigStore = defineStore('config', {
    state: loadConfig,
    actions: {
        saveConfig() {
            const { volume } = this;
            const config = { volume };
            if (validateConfig(config)) {
                localStorage.setItem('__config', JSON.stringify(config));
            } else {
                console.error('配置异常', config);
                localStorage.removeItem('__config');
            }
        },
        setVolume(volume: number) {
            if (!validateConfig(volume)) return;

            this.volume = volume;

            this.saveConfig();
        }
    }
});