export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-[var(--color-ink)] py-10 text-center text-white">
      <p className="text-lg font-bold">NOVA STORE</p>
      <p className="mx-auto mt-2 max-w-md text-xs text-white/60">
        A concept e-commerce demo designed and built by{' '}
        <a href="https://abhishek-sain.github.io/bigcreater65/" className="underline hover:text-white" target="_blank" rel="noopener noreferrer">
          BIGCREATER65
        </a>
        . Not a real store.
      </p>
    </footer>
  )
}
