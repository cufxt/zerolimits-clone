<script setup lang="ts">
import Bg from '@/components/buttons/Default/Bg.vue'
import Arrow from '@/components/buttons/Default/Arrow.vue'

defineProps<{
  text: string
}>()
</script>

<template>
  <span class="button-inner">
    <span class="bg">
      <Bg />
    </span>

    <span class="content">
      <span class="text">{{ text }}</span>
      <Arrow class="arrow" />
    </span>
  </span>
</template>

<style lang="scss" scoped>
.button-inner {
  --width: #{v(150)};
  --height: #{v(47)};

  position: relative;
  display: block;
  width: var(--width);
  height: var(--height);

  .bg {
    position: absolute;
    left: 50%;
    top: 0;
    width: fit-content;
    height: 100%;
    transform: translateX(-50%);
    z-index: var(--z-bg);

    svg {
      width: var(--width);
      height: var(--height);
    }
  }

  .content {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 v(18);
    gap: v(4);
    height: inherit;

    .text {
      font-weight: 600;
      font-size: v(10.5);
      letter-spacing: v(0.2);
      margin-left: v(4);
    }

    .arrow {
      width: v(14);
    }
  }
}
</style>
