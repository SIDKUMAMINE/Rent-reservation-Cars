import type { ReactNode } from 'react'
import { pickupIds, type PickupId } from '../config'
import type { Dict } from '../i18n/dict'
import { moroccoNow, type Draft } from '../lib/booking'

export type UpdateDraft = (patch: Partial<Draft>) => void

export function Field({ id, label, error, wide, children }: { id: string; label: string; error?: string; wide?: boolean; children: ReactNode }) {
  return (
    <div className={wide ? 'field wide' : 'field'}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <p className="error" id={`${id}-error`}>{error}</p>}
    </div>
  )
}

const times = Array.from({ length: 48 }, (_, i) => `${String(i >> 1).padStart(2, '0')}:${i % 2 ? '30' : '00'}`)

interface MomentProps {
  id: string
  label: string
  timeLabel: string
  day: string
  time: string
  min?: string
  error?: string
  onDay: (v: string) => void
  onTime: (v: string) => void
}

/** Date et heure sur une ligne. */
export function MomentField({ id, label, timeLabel, day, time, min, error, onDay, onTime }: MomentProps) {
  return (
    <Field id={id} label={label} error={error}>
      <div className="moment">
        <input id={id} type="date" value={day} min={min || moroccoNow().slice(0, 10)} aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined} onChange={(e) => onDay(e.target.value)} />
        <select id={`${id}-time`} aria-label={`${label}, ${timeLabel}`} value={time} onChange={(e) => onTime(e.target.value)}>
          {times.map((v) => <option key={v}>{v}</option>)}
        </select>
      </div>
    </Field>
  )
}

export function PlaceSelect({ id, t, value, onChange }: { id: string; t: Dict; value: PickupId; onChange: (v: PickupId) => void }) {
  return (
    <select id={id} value={value} onChange={(e) => onChange(e.target.value as PickupId)}>
      {pickupIds.map((p) => <option key={p} value={p}>{t.pickups[p]}</option>)}
    </select>
  )
}

export function TripFields({ prefix, t, draft, update, errorFor }: { prefix: string; t: Dict; draft: Draft; update: UpdateDraft; errorFor?: (f: 'from' | 'to') => string | undefined }) {
  const b = t.booking
  return (
    <>
      <MomentField id={`${prefix}-from`} label={b.from} timeLabel={b.time} day={draft.from} time={draft.fromTime} error={errorFor?.('from')}
        onDay={(from) => update({ from })} onTime={(fromTime) => update({ fromTime })} />
      <MomentField id={`${prefix}-to`} label={b.to} timeLabel={b.time} day={draft.to} time={draft.toTime} min={draft.from} error={errorFor?.('to')}
        onDay={(to) => update({ to })} onTime={(toTime) => update({ toTime })} />
    </>
  )
}
