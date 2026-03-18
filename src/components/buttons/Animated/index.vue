<script setup lang="ts">
import { onMounted, shallowRef } from 'vue'
import { shuffleText } from '@/utils'
import { gsap } from 'gsap'

import Bg from '@/components/buttons/Animated/Bg.vue'
import Arrow from '@/components/buttons/Animated/Arrow.vue'

defineProps<{
  text: string
}>()

const btnRef = shallowRef<HTMLElement>()

function initAnim() {
  if (!btnRef.value) return

  const textEl = btnRef.value.querySelector('.text')
  const arrowEl = btnRef.value.querySelector('.arrow')

  gsap.fromTo(
    btnRef.value,
    {
      scale: 0.8,
      opacity: 0,
    },
    {
      scale: 1,
      opacity: 1,
      duration: 2,
      ease: 'power3.out',
    },
  )

  gsap.fromTo(
    arrowEl,
    {
      scale: 0.8,
      opacity: 0,
      xPercent: -200,
    },
    {
      scale: 1,
      opacity: 1,
      xPercent: 0,
      duration: 1,
      ease: 'power3.out',
    },
  )

  if (textEl) shuffleText(textEl, 2000)
}

onMounted(initAnim)
</script>

<template>
  <span ref="btnRef" class="button-inner">
    <span class="bg">
      <Bg class="bg-inner" />
    </span>

    <span class="lines">
      <span class="line-group">
        <span class="line" />
        <span class="line" />
      </span>

      <span class="line-group">
        <span class="line" />
        <span class="line" />
      </span>
    </span>

    <span class="content">
      <span class="text">{{ text }}</span>
      <Arrow class="arrow" />
    </span>
  </span>
</template>

<style lang="scss" scoped>
.button-inner {
  --width: #{v(152)};
  --height: #{v(47)};

  position: relative;
  display: block;
  width: var(--width);
  height: var(--height);

  &:hover {
    .bg-inner:deep(.green) {
      opacity: 0.9;
    }

    .bg-inner:deep(.black) {
      opacity: 0.1;
    }

    .lines {
      .line-group {
        &:nth-child(1) {
          transform: translateX(v(73));

          .line:nth-child(1),
          .line:nth-child(2) {
            transform: scale(1, 0.5);
          }
        }

        &:nth-child(2) {
          transform: translateX(v(-76));

          .line:nth-child(1),
          .line:nth-child(2) {
            transform: scale(1, 0.5);
          }
        }
      }
    }

    .arrow {
      --c-shadow-1: rgba(255, 255, 255, 0.7);
      --c-shadow-2: #fff;

      color: #fff;
    }
  }

  .bg {
    position: absolute;
    left: 50%;
    top: 0;
    width: fit-content;
    height: 100%;
    transform: translateX(-50%);
    z-index: var(--z-bg);
  }

  .lines {
    .line-group {
      position: absolute;
      display: flex;
      align-items: center;
      gap: v(4);
      transition: transform 1s var(--ease-out);
      will-change: transform;

      &:nth-child(1) {
        top: v(-3);
        left: v(23);

        .line {
          &:nth-child(1) {
            width: v(6);
            transform: scale(1.4, 0.5);
            transform-origin: right;
          }

          &:nth-child(2) {
            width: v(17);
            transform: scale(0.2, 0.5);
          }
        }
      }

      &:nth-child(2) {
        top: v(47);
        left: v(108);

        .line {
          &:nth-child(1) {
            width: v(9);
            transform: scale(0.2, 0.5);
            transform-origin: right;
          }

          &:nth-child(2) {
            width: v(4);
            transform: scale(3, 0.5);
          }
        }
      }

      .line {
        height: v(2);
        border-radius: v(10);
        background: #2df872;
        box-shadow:
          0 0 v(3) var(--c-shadow-1),
          0 0 v(5) var(--c-shadow-2);
        transform-origin: left;
        transition: transform 1s var(--ease-out);
        will-change: transform;
      }
    }
  }

  .content {
    display: flex;
    align-items: center;
    padding: 0 v(18);
    gap: v(4);
    height: inherit;

    .text {
      font-weight: 700;
      font-size: v(8.5);
      letter-spacing: v(3);
      text-transform: uppercase;
      margin-left: v(33);
    }

    .arrow {
      position: absolute;
      top: 38%;
      left: 63%;
      width: v(14);
      will-change: transform;
    }
  }
}
</style>
