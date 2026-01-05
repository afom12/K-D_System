export const shortcuts = {
  search: 'ctrl+k',
  theme: 'ctrl+shift+t',
  sidebar: 'ctrl+b'
}

export function setupKeyboardShortcuts(onSearch, onThemeToggle, onSidebarToggle) {
  const handleKeyDown = (e) => {
    // Search: Ctrl+K or Cmd+K
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault()
      onSearch()
    }
    // Theme: Ctrl+Shift+T or Cmd+Shift+T
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'T') {
      e.preventDefault()
      onThemeToggle()
    }
    // Sidebar: Ctrl+B or Cmd+B
    if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
      e.preventDefault()
      onSidebarToggle()
    }
  }

  window.addEventListener('keydown', handleKeyDown)
  return () => window.removeEventListener('keydown', handleKeyDown)
}



