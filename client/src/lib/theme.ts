export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'meet-up-theme'

export function getStoredTheme(): Theme | null {
  const value = localStorage.getItem(STORAGE_KEY)
  return value === 'light' || value === 'dark' ? value : null
}

export function getSystemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export function resolveTheme(): Theme {
  return getStoredTheme() ?? getSystemTheme()
}

export function applyTheme(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme)
}

export function setTheme(theme: Theme) {
  localStorage.setItem(STORAGE_KEY, theme)
  applyTheme(theme)
}

export function initTheme() {
  applyTheme(resolveTheme())

  const media = window.matchMedia('(prefers-color-scheme: dark)')
  const onChange = () => {
    if (!getStoredTheme()) applyTheme(getSystemTheme())
  }

  media.addEventListener('change', onChange)
}
