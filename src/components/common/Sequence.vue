<template>
  <canvas ref="canvasRef" class="sequence-canvas"></canvas>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useSequenceStore } from '@/stores/sequence'

const sequenceStore = useSequenceStore()
const { frameCount } = sequenceStore

const canvasRef = ref<HTMLCanvasElement | null>(null)
const images = ref<HTMLImageElement[]>([])

let currentFrame = 0
let targetFrame = 0

function resizeCanvas() {
  if (!canvasRef.value) return

  canvasRef.value.width = window.innerWidth
  canvasRef.value.height = window.innerHeight
}

async function preload() {
  resizeCanvas()

  for (let i = 1; i <= frameCount; i++) {
    const img = new Image()
    img.src = `/src/assets/images/sequences/frames/frame_${String(i).padStart(4, '0')}.webp`

    await new Promise<void>((resolve) => {
      img.onload = () => {
        if (i % 10 === 0 || i === frameCount) {
          sequenceStore.setProgressNumber(i)
        }

        resolve()
      }
    })

    images.value.push(img)
  }

  drawFrame(0)
}

const drawFrame = (index: number) => {
  const canvas = canvasRef.value

  if (!canvas) return

  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const total = frameCount
  let frameIndex = Math.floor(index) % total

  if (frameIndex < 0) frameIndex += total

  const frame = images.value[frameIndex]
  if (!frame) return

  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(frame, 0, 0, canvas.width, canvas.height)
}

function animate() {
  const diff = targetFrame - currentFrame

  if (Math.abs(diff) > 0.1) {
    currentFrame += diff * 0.15
    drawFrame(currentFrame)
  }

  requestAnimationFrame(animate)
}

function onWheel(e: WheelEvent) {
  e.preventDefault()
  targetFrame += e.deltaY * 0.025

  targetFrame = Math.max(0, Math.min(targetFrame, frameCount - 1)) //TODO sync
}

onMounted(async () => {
  await preload()

  window.addEventListener('wheel', onWheel, { passive: false })

  animate()
})

onUnmounted(() => {
  window.removeEventListener('wheel', onWheel)
})
</script>

<style scoped lang="scss">
.sequence-canvas {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
}
</style>
