export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

export function formatDate(date?: string) {
  if (!date) return 'Coming soon'
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date))
}

export function truncate(text = '', length = 120) {
  return text.length > length ? `${text.slice(0, length).trim()}...` : text
}

export function wordCountFromPortableText(blocks: any[] = []) {
  return blocks
    .flatMap((block) => block.children || [])
    .map((child) => child.text || '')
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
}

