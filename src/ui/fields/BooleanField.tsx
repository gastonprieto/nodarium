import { useId } from 'react'

// Native `switch` attribute support is Safari-only (see modern-web-guidance "switch");
// polyfill role/appearance/drag behavior elsewhere. Feature-detected, loaded once; guarded
// so test/SSR environments without `matchMedia` (e.g. jsdom) don't crash on import.
if (
  typeof HTMLInputElement !== 'undefined' &&
  !('switch' in HTMLInputElement.prototype) &&
  typeof globalThis.matchMedia === 'function'
) {
  import('input-switch-polyfill').catch(() => {})
}

export function BooleanField({ label, value, onChange }: { label: string; value: boolean; onChange(v: boolean): void }) {
  const id = useId()
  return (
    <div className="field field-inline">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        className="switch"
        type="checkbox"
        checked={value}
        onChange={(e) => onChange(e.target.checked)}
        {...({ switch: '' } as Record<string, string>)}
      />
    </div>
  )
}
