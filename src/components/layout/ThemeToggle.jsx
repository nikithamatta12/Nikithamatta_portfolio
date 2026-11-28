import Icon from '../ui/Icon'

// Light / dark switch. The `dark` class on <html> drives every colour (see index.css).
export default function ThemeToggle({ dark, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={dark ? 'Light mode' : 'Dark mode'}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink backdrop-blur-md transition duration-200 hover:border-navy hover:text-navy"
    >
      <Icon name={dark ? 'sun' : 'moon'} size={17} />
    </button>
  )
}
