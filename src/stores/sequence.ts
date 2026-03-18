import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useSequenceStore = defineStore('sequence', () => {
  const progressNumber = ref<number>(0)
  const isLoadDone = ref<boolean>(false)

  const frameCount: number = 1013

  function setProgressNumber(number: number) {
    progressNumber.value = number

    if (number === frameCount) setLoadDone()
  }

  function setLoadDone() {
    isLoadDone.value = true
  }

  return { progressNumber, isLoadDone, frameCount, setProgressNumber }
})
