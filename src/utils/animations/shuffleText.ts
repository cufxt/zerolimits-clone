import { shuffleArr } from '@/utils'
import { gsap } from 'gsap'

export function shuffleText(element: Element, duration: number = 1200) {
  type TElement = HTMLElement & {
    tw?: gsap.core.Timeline
    dataset: DOMStringMap & {
      originalText?: string
    }
  }

  const el = element as TElement
  const shufflePerSecond = 10

  function shuffleElementText(elem: TElement): void {
    const words = elem.innerText.split(' ')
    const shuffledWords = words.map((word) => shuffleArr([...word]).join(''))
    elem.innerText = shuffledWords.join(' ')
  }

  function restoreOriginalText(elem: TElement): void {
    if (elem.dataset.originalText) {
      elem.innerText = elem.dataset.originalText
      delete elem.dataset.originalText
      gsap.set(elem, { clearProps: 'minWidth,maxWidth,whiteSpace' })
    }
  }

  if (el.tw) {
    el.tw.kill()
  }

  el.dataset.originalText = el.innerText

  const rect = el.getBoundingClientRect()
  gsap.set(el, {
    minWidth: `${rect.width}px`,
    maxWidth: `${rect.width}px`,
    whiteSpace: 'nowrap',
  })

  el.tw = gsap.timeline({
    onComplete: () => restoreOriginalText(el),
  })

  const durationInSeconds = duration / 1000
  const shuffleCount = Math.floor(shufflePerSecond * durationInSeconds)
  const shuffleDelay = durationInSeconds / shuffleCount

  for (let i = 0; i < shuffleCount; i++) {
    el.tw.add(() => shuffleElementText(el), shuffleDelay * i)
  }
}
