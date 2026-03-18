export function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function shuffleArr<T>(arr: T[]): T[] {
  const res = [...arr]

  for (let i = res.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))

    ;[res[i], res[j]] = [res[j]!, res[i]!]
  }

  return res
}
