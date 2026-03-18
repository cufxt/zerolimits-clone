<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { gsap } from 'gsap'
import { delay } from '@/utils'
import { useSequenceStore } from '@/stores/sequence.ts'
import { storeToRefs } from 'pinia'

import LogosWrapper from '@/components/common/Logos.vue'

const sequenceStore = useSequenceStore()
const { isLoadDone, progressNumber } = storeToRefs(sequenceStore)
const { frameCount } = sequenceStore

const loaderRef = shallowRef<HTMLElement>()
let timeline: GSAPTimeline | null = null

const progressValueVisibility = ref<boolean>(false)

function initAnim() {
  if (!loaderRef.value) return

  const logoWrapperEls = loaderRef.value.querySelectorAll('.logo-wrapper')
  const logoDividerEl = loaderRef.value.querySelector('.logo-divider')
  const mainLogoEl = loaderRef.value.querySelector('.main-logo')
  const progressLineEl = loaderRef.value.querySelector('.progress-line')

  const ANIM_PARAMS = { duration: 1.7, ease: 'power4.out' }

  timeline = gsap.timeline({
    onComplete: () => {
      progressValueVisibility.value = true
    },
  })

  timeline
    .fromTo(
      logoWrapperEls,
      {
        opacity: 0,
        x: (i) => (i ? '70%' : '-70%'),
      },
      {
        opacity: 1,
        x: 0,
        ...ANIM_PARAMS,
      },
      0,
    )
    .fromTo(
      logoDividerEl,
      {
        opacity: 0,
      },
      {
        opacity: 1,
        ...ANIM_PARAMS,
      },
      0,
    )
    .fromTo(
      mainLogoEl,
      {
        opacity: 0,
        y: '50%',
      },
      {
        opacity: 1,
        y: 0,
        ...ANIM_PARAMS,
      },
      0,
    )
    .fromTo(
      progressLineEl,
      {
        opacity: 0,
        scaleX: 0.2,
      },
      {
        opacity: 1,
        scaleX: 1,
        duration: 1.5,
        ease: 'power4.out',
      },
      0.2,
    )
}

async function hide() {
  if (!loaderRef.value) return

  const contentEl = loaderRef.value.querySelector('.content')
  const halfOnWindowHeight = window.innerHeight / 2

  await delay(300)

  gsap.to(loaderRef.value, {
    y: '-100%',
    duration: 1.2,
    ease: 'expo.inOut',
  })

  gsap.to(contentEl, {
    y: halfOnWindowHeight,
    opacity: 0.1,
    delay: 0.15,
    duration: 0.9,
    ease: 'expo.inOut',
  })
}

const formattedProgress = computed<number>(() => {
  return Math.round((progressNumber.value / frameCount) * 100)
})

watch(isLoadDone, (value: boolean) => {
  if (value) hide()
})

onMounted(initAnim)

onBeforeUnmount(() => {
  if (timeline) {
    timeline.kill()
    timeline = null
  }
})
</script>

<template>
  <div ref="loaderRef" class="loader">
    <div class="bgs">
      <div class="bg-first" />
      <div class="bg-second" />
      <div class="bg-third" />
    </div>

    <div class="content">
      <LogosWrapper />

      <div class="main-logo">
        <img src="@/assets/images/logos/main.svg" alt="logo" />
      </div>

      <div class="progress-line">
        <Transition name="fade">
          <div
            v-if="progressValueVisibility"
            :style="`--progress-fill: ${formattedProgress}`"
            class="progress-fill"
          >
            <p class="progress-number">{{ formattedProgress }}%</p>
          </div>
        </Transition>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.loader {
  position: fixed;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: clip;
  z-index: var(--z-loader);

  .bgs {
    position: absolute;
    inset: 0;
    z-index: var(--z-bg);

    .bg-first,
    .bg-third {
      position: absolute;
      inset: 0;
      background-image: url('@/assets/images/bgs/menu.webp');
      background-size: cover;
      background-repeat: no-repeat;
    }

    .bg-second {
      position: absolute;
      inset: 0;
      background-color: rgba(32, 35, 33, 0.9);
    }

    .bg-third {
      background-image: url('@/assets/images/bgs/loader.webp');
    }
  }

  .content {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-bottom: v(30);
    z-index: var(--z-base);

    .main-logo {
      width: v(206);
      height: v(58);
      margin-bottom: v(35);

      img {
        width: 100%;
      }
    }

    .progress-line {
      position: relative;
      width: 97%;
      height: v(2);
      margin: 0 auto;
      background-color: rgba(255, 255, 255, 0.2);

      .progress-fill {
        position: absolute;
        inset: 0;
        background-color: #2df872;
        transform: scaleX(calc(var(--progress-fill) / 100));
        transform-origin: left;
        box-shadow:
          0 0 v(7) var(--c-shadow-1),
          0 0 v(20) var(--c-shadow-2);

        .progress-number {
          position: absolute;
          right: 0;
          bottom: v(-17);
          font-size: v(9);
          font-weight: 400;
          letter-spacing: v(0.3);
          text-shadow:
            0 0 v(3) var(--c-shadow-1),
            0 0 v(5) var(--c-shadow-2);
          transform: translateX(50%);
        }
      }
    }
  }
}
</style>
