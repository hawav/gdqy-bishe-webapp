<template>
    <div id="container">
        <div class="row">
            <svg width="200" height="150" viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg">
                <rect x="20" y="20" width="160" height="80" rx="10" fill="#c0c0c0" />
                <rect x="25" y="25" width="150" height="70" rx="5" fill="#fff" />
                <rect x="20" y="110" width="160" height="20" fill="#a0a0a0" />
                <line x1="20" y1="110" x2="180" y2="110" stroke="#808080" stroke-width="2" />
                <circle cx="100" cy="120" r="5" fill="#808080" />
            </svg>
            <div class="connection"></div>
            <svg width="200" height="100" viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="20" y="20" width="160" height="60" fill="#2e7d32" />
                <rect x="25" y="25" width="150" height="50" fill="#1b5e20" />
                <line x1="25" y1="75" x2="175" y2="75" stroke="#ffff00" stroke-width="2" />
                <rect x="30" y="30" width="20" height="20" fill="#ffffff" />
                <rect x="60" y="30" width="80" height="20" fill="#ffffff" />
                <circle cx="180" cy="40" r="5" fill="#ffff00" />
                <circle cx="180" cy="60" r="5" fill="#ffff00" />
            </svg>
            <div class="connection"></div>
            <svg width="150" height="150" viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg">
                <circle cx="75" cy="75" r="50" fill="#666666" />
                <circle cx="75" cy="75" r="20" fill="#333333" />
                <g transform="rotate(0 75 75)">
                    <rect x="55" y="10" width="10" height="30" fill="#999999" />
                    <rect x="55" y="110" width="10" height="30" fill="#999999" />
                    <rect x="10" y="55" width="30" height="10" fill="#999999" />
                    <rect x="110" y="55" width="30" height="10" fill="#999999" />
                </g>
                <g transform="rotate(45 75 75)">
                    <rect x="55" y="10" width="10" height="30" fill="#999999" />
                    <rect x="55" y="110" width="10" height="30" fill="#999999" />
                    <rect x="10" y="55" width="30" height="10" fill="#999999" />
                    <rect x="110" y="55" width="30" height="10" fill="#999999" />
                </g>
                <g transform="rotate(90 75 75)">
                    <rect x="55" y="10" width="10" height="30" fill="#999999" />
                    <rect x="55" y="110" width="10" height="30" fill="#999999" />
                    <rect x="10" y="55" width="30" height="10" fill="#999999" />
                    <rect x="110" y="55" width="30" height="10" fill="#999999" />
                </g>
            </svg>
        </div>
        <div style="width: 32em; margin-top: 4em;">
            <div>
                <el-icon style="color: #5790ff">
                    <Check />
                </el-icon>
                网页与树莓派服务连接正常
            </div>
            <div>
                <el-icon style="color: #5790ff">
                    <Check />
                </el-icon>
                与 WeiJun Dial 连接正常
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { Check } from '@element-plus/icons-vue';


</script>

<style scoped>
#container {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.row {
    display: flex;
    align-items: center;
}

.connection {
    border: 1px dashed #5790ff;
    height: 1px;
    width: 128px;
}
</style>