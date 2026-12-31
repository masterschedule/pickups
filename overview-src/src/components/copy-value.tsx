import { useEffect, useRef, useState } from "react"
import { Check, Copy } from "lucide-react"

/** A number with a button that copies it. If the browser refuses, the number is selected, ready for Ctrl+C. */
export function CopyValue({ name, value }: { name: string; value: string }) {
  const text = useRef<HTMLSpanElement>(null)
  const [said, setSaid] = useState("")

  useEffect(() => {
    if (!said) return
    const timer = setTimeout(() => setSaid(""), 2500)
    return () => clearTimeout(timer)
  }, [said])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value.trim())
      setSaid("Copied")
    } catch {
      if (text.current) getSelection()?.selectAllChildren(text.current)
      setSaid("Press Ctrl+C")
    }
  }

  return (
    <span className="copy-value">
      <span ref={text}>{value}</span>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${name} ${value}`}
        title={`Copy ${name}`}
      >
        {said === "Copied" ? <Check aria-hidden /> : <Copy aria-hidden />}
      </button>
      <span role="status">{said}</span>
    </span>
  )
}
