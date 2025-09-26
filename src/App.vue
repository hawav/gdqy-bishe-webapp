<script setup lang="ts">
import { RouterLink, RouterView, useRouter } from 'vue-router'
import HelloWorld from './components/HelloWorld.vue'
import Footer from './components/Footer.vue'
import { useDialStore } from './stores/dialStore';
import { storeToRefs } from 'pinia';
import { computed } from 'vue';

const router = useRouter();

function gohome() {
  router.push('/');
}
// 基于力反馈的智能旋钮控制器设计与实现
</script>

<template>
  <!-- <header>
    <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld msg="You did it!" />

      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
      </nav>
    </div>
  </header> -->

  <div id="container">
    <header>
      <h1 style="cursor: pointer;" @click="gohome">WeiJun Dial</h1>
    </header>
    <main>
      <RouterView />
    </main>
    <footer>
      <Footer />
    </footer>
  </div>

  <!-- <el-container style="height: 100vh;">
    <el-header>
      <h1 @click="gohome">WeiJun Dial</h1>
    </el-header>
    <el-main>
    </el-main>
    <el-footer height="36px">
      <Footer />
    </el-footer>
  </el-container> -->

</template>

<style scoped>
#container {
  height: 100vh;
}

header {
  padding: 0 2em;
  position: fixed;
  /* color: #eee; */
  color: #2c3e50;
  line-height: 1.5;
  max-height: 100vh;
  z-index: 1;
}

footer {
  position: fixed;
  bottom: 0;
}
</style>
