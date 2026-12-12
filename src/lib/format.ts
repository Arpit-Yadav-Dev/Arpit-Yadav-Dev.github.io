/** 3 → "03" */
export const pad2 = (n: number) => String(n).padStart(2, '0')

/** Zero-based index → "E01" */
export const episodeCode = (index: number) => `E${pad2(index + 1)}`

/** Season number → "S03" */
export const seasonCode = (n: number) => `S${pad2(n)}`
