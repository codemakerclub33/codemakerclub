'use client'

import { useState } from 'react'

/** Buton cu confirmare pe pagină (fereastra confirm a browserului poate fi ascunsă). */
export default function ConfirmButton({
  label,
  intrebare,
  onConfirm,
  confirmLabel = 'Da, șterge',
  className = 'text-xs text-slate-500 hover:text-red-600',
}: {
  label: string
  intrebare: string
  onConfirm: () => void
  confirmLabel?: string
  className?: string
}) {
  const [intreaba, setIntreaba] = useState(false)

  if (!intreaba) {
    return (
      <button type="button" className={className} onClick={() => setIntreaba(true)}>
        {label}
      </button>
    )
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-2 text-xs">
      <span className="text-slate-700">{intrebare}</span>
      <button
        type="button"
        className="font-semibold text-red-600 hover:underline"
        onClick={() => {
          setIntreaba(false)
          onConfirm()
        }}
      >
        {confirmLabel}
      </button>
      <button type="button" className="text-slate-500 hover:underline" onClick={() => setIntreaba(false)}>
        Nu
      </button>
    </span>
  )
}
