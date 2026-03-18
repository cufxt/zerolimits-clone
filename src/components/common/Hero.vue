<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { useSequenceStore } from '@/stores/sequence.ts'
import { shuffleText } from '@/utils'
import { gsap } from 'gsap'
import { storeToRefs } from 'pinia'

import DefaultBtn from '@/components/buttons/Default/index.vue'
import LogosWrapper from '@/components/common/Logos.vue'
import LogoBig from '@/components/icons/LogoBig.vue'
import AnimatedBtn from '@/components/buttons/Animated/index.vue'

const sequenceStore = useSequenceStore()
const { isLoadDone } = storeToRefs(sequenceStore)

const heroRef = shallowRef<HTMLElement>()
let timeline: GSAPTimeline | null = null

const enterBtnVisibility = ref<boolean>(false)

function initAnim() {
  if (!heroRef.value) return

  const bigLogoWrapperEl = heroRef.value.querySelector('.big-logo__wrapper')

  if (!bigLogoWrapperEl) return

  const logosWrapperEl = heroRef.value.querySelectorAll('.logos-wrapper')
  const logoWrapperEls = heroRef.value.querySelectorAll('.logo-wrapper')
  const bigLogoWrapperLine1El = bigLogoWrapperEl.querySelector('.logo-big__line-1')
  const bigLogoWrapperLine2El = bigLogoWrapperEl.querySelector('.logo-big__line-2')
  const lineEls = bigLogoWrapperEl.querySelectorAll('.line')
  const lineTextEls = bigLogoWrapperEl.querySelectorAll('.line-group .text')
  const descriptionEl = heroRef.value.querySelector('.description')

  timeline = gsap.timeline({ paused: true, delay: 0.9 })

  timeline
    .fromTo(
      bigLogoWrapperEl,
      {
        opacity: 0,
        scale: 1.3,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 2,
        ease: 'power3.out',
      },
      0,
    )
    .fromTo(
      bigLogoWrapperLine1El,
      {
        yPercent: 70,
      },
      {
        yPercent: 0,
        duration: 2,
        ease: 'power3.out',
      },
      0,
    )
    .fromTo(
      bigLogoWrapperLine2El,
      {
        yPercent: -70,
      },
      {
        yPercent: 0,
        duration: 2,
        ease: 'power3.out',
      },
      0,
    )
    .fromTo(
      lineEls,
      {
        scaleX: 0,
      },
      {
        scaleX: 1,
        duration: 2,
        ease: 'power3.out',
      },
      0,
    )
    .call(
      () => {
        lineTextEls.forEach((textEl) => shuffleText(textEl))
      },
      undefined,
      0,
    )
    .fromTo(
      descriptionEl,
      {
        letterSpacing: '1.3rem',
        opacity: 0,
      },
      {
        letterSpacing: '0.5rem',
        opacity: 1,
        duration: 1.5,
        ease: 'power3.out',
      },
      0.5,
    )
    .fromTo(
      logosWrapperEl,
      {
        opacity: 0,
      },
      {
        opacity: 1,
        duration: 1.5,
        ease: 'power3.out',
      },
      '<+0.5',
    )
    .fromTo(
      logoWrapperEls,
      {
        x: (i) => (i ? '70%' : '-70%'),
      },
      {
        x: 0,
        duration: 1.5,
        ease: 'power3.out',
      },
      '<',
    )
    .call(
      () => {
        setEnterBtnVisibility(true)
      },
      undefined,
      '<+0.3',
    )
}

function setEnterBtnVisibility(value: boolean) {
  enterBtnVisibility.value = value
}

watch(isLoadDone, (value: boolean) => {
  if (value) timeline?.play()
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
  <div ref="heroRef" class="hero">
    <a
      target="_blank"
      href="https://www.youtube.com/playlist?list=PLDjMP4ry31tvJnmVnYLWRF3w99vWym5Uf"
      class="link"
    >
      <DefaultBtn text="Accessible version" />
    </a>

    <div class="content">
      <LogosWrapper class="logos-wrapper" />

      <div class="big-logo__wrapper">
        <LogoBig />

        <div class="rings">
          <img src="@/assets/icons/ring.webp" alt="" />
          <img src="@/assets/icons/ring.webp" alt="" />
        </div>

        <div class="titles">
          <p>The</p>
          <p>Of</p>
        </div>

        <div class="lines">
          <div class="line-group">
            <div class="line" />
            <div class="line" />
          </div>

          <div class="line-group">
            <div class="line" />
            <p class="text">zero</p>
            <div class="line" />
          </div>

          <div class="line-group">
            <div class="line" />
          </div>

          <div class="line-group">
            <div class="line" />
            <p class="text">limits</p>
            <div class="line" />
          </div>
        </div>
      </div>

      <p class="description">
        <span>Explore new paths.</span>
        <span>Find your gift.</span>
      </p>

      <button class="button">
        <AnimatedBtn v-if="enterBtnVisibility" text="Enter" />
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.hero {
  position: fixed;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: var(--z-base);

  .link {
    position: absolute;
    right: v(27);
    top: v(27);
  }

  .content {
    display: flex;
    flex-direction: column;
    align-items: center;

    .logos-wrapper {
      margin-bottom: v(28);
    }

    .big-logo__wrapper {
      position: relative;
      width: v(545);
      margin-bottom: v(24);
      will-change: transform;

      .rings {
        img {
          position: absolute;
          bottom: v(25);
          width: v(21);
          height: v(21);
          will-change: transform;

          &:first-child {
            left: v(-20);
          }

          &:last-child {
            right: v(-20);
          }
        }
      }

      .titles {
        p {
          position: absolute;
          font-weight: 600;
          letter-spacing: v(5);
          text-shadow:
            0 0 v(3) var(--c-shadow-1),
            0 0 v(5) var(--c-shadow-2);
          text-transform: uppercase;

          &:first-child {
            top: v(1.5);
            left: v(107);
          }

          &:last-child {
            top: v(55);
            right: v(118);
          }
        }
      }

      .line-group {
        position: absolute;
        display: flex;
        align-items: flex-end;
        will-change: transform;

        &:nth-child(1) {
          left: v(380);
          top: v(3);
          gap: v(6);

          .line:first-child {
            width: v(11);
          }

          .line:last-child {
            width: v(48);
          }
        }

        &:nth-child(2) {
          left: v(35);
          top: v(65);
          gap: v(4);

          .line:nth-child(1) {
            width: v(48);
            transform-origin: left;
          }

          .line:nth-child(3) {
            position: absolute;
            left: v(96);
            top: 50%;
            width: v(11);
            transform: scale(1, 0.5) translateY(-50%);
          }

          .text {
            position: absolute;
            left: v(56);
            top: 50%;
            transform: translateY(-60%);
          }
        }

        &:nth-child(3) {
          left: v(200);
          bottom: v(-9);

          .line {
            width: v(19);
          }
        }

        &:nth-child(4) {
          left: v(460);
          top: v(152);
          gap: v(4);

          .line:nth-child(1) {
            width: v(22);
          }

          .line:nth-child(3) {
            position: absolute;
            left: v(88);
            top: 50%;
            width: v(7);
            transform: scale(1, 0.5) translateY(-50%);
          }

          .text {
            position: absolute;
            left: v(30);
            top: 50%;
            transform: translateY(-60%);
          }
        }

        .line {
          height: v(2);
          border-radius: v(10);
          background: #2df872;
          box-shadow:
            0 0 v(3) var(--c-shadow-1),
            0 0 v(5) var(--c-shadow-2);
          transform: scale(1, 0.5);
          transform-origin: center;
          will-change: transform;
        }

        .text {
          font-family: 'Modern Wakandan', sans-serif;
          font-weight: 700;
          text-shadow:
            0 0 v(3) var(--c-shadow-1),
            0 0 v(5) var(--c-shadow-2);
          letter-spacing: v(5);
          font-size: v(6);
          line-height: v(5);
          color: #2df872;
          text-transform: uppercase;
        }
      }
    }

    .description {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: v(30);
      font-size: v(12);
      font-weight: 700;
      letter-spacing: 0.5rem;
      line-height: 1.125;
      text-transform: uppercase;
      text-shadow:
        0 0 v(5) rgb(255 255 255 / 50%),
        0 0 v(3) #1e1e1e,
        0 0 v(3) #1e1e1e;

      &::before {
        content: '';
        position: absolute;
        left: 50%;
        top: 5%;
        width: 140%;
        height: 90%;
        background: linear-gradient(
          90deg,
          rgba(0, 150, 77, 0) 0%,
          #00964d 50%,
          rgba(0, 150, 77, 0) 100%
        );
        filter: blur(v(4));
        opacity: 0.7;
        transform: translateX(-50%);
        z-index: var(--z-bg);
      }
    }

    .button {
      width: v(152);
      height: v(47);
    }
  }
}
</style>
