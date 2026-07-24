// simple typings for Telegram WebApp to avoid TS errors
declare global {
  interface Window {
    Telegram?: any
  }
}

import { h, render } from 'preact'
import './styles.css'
import App from './App'

// Wait for DOM
const root = document.getElementById('app')!

// Initialize Telegram WebApp if available
function initTelegram() {
  try {
    const tg = window.Telegram?.WebApp
    if (tg) {
      tg.expand?.()
      tg.ready()
      // Optionally set background to match design token
      const theme = tg?.isDarkMode ? 'dark' : 'light'
      document.documentElement.setAttribute('data-theme', theme)
    }
  } catch (e) {
    console.warn('Telegram WebApp init failed', e)
  }
}

initTelegram()

render(<App />, root)
