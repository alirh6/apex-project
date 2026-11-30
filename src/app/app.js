

function applyTheme (theme) {
  document.documentElement.dataset.theme = theme
  document.documentElement.classList.toggle('is-dark' , theme === 'dark')
}

export async function bootstrap() {
  const rootElement = document.getElementById('app')

  if (!rootElement) {
    throw new Error('[Bootstrap] Root element #app not found')
  }
}