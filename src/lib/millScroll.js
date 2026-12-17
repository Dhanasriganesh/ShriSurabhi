export const millScroll = {
  current: 0,
  px: 0,
  py: 0,
}

export function readStoryProgress() {
  const story = document.getElementById('mill-story')
  if (!story) return 0
  const total = story.offsetHeight - window.innerHeight
  if (total <= 0) return 0
  const scrolled = Math.min(Math.max(-story.getBoundingClientRect().top, 0), total)
  return scrolled / total
}

export function storyIsVisible() {
  const story = document.getElementById('mill-story')
  if (!story) return false
  const rect = story.getBoundingClientRect()
  return rect.bottom > 80 && rect.top < window.innerHeight
}
