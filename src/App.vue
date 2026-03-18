<script setup lang="ts">
import Loader from '@/components/common/Loader.vue'
import Sequence from '@/components/common/Sequence.vue'
import Hero from '@/components/common/Hero.vue'
import Footer from '@/components/common/Footer.vue'
</script>

<template>
  <div class="app">
    <Loader />
    <Sequence />
    <Hero />
    <Footer />
  </div>
</template>

<style lang="scss" scoped>
.app {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}
</style>
