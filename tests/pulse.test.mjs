import test from 'node:test'
import assert from 'node:assert/strict'
import { getPulse } from '../src/data/pulse.ts'

test('статус учитывает московское время и часы работы', () => {
  assert.equal(getPulse(new Date('2026-01-15T04:59:00Z')).open, false)
  assert.equal(getPulse(new Date('2026-01-15T05:00:00Z')).open, true)
  assert.equal(getPulse(new Date('2026-01-15T18:59:00Z')).open, true)
  assert.equal(getPulse(new Date('2026-01-15T19:00:00Z')).open, false)
})

test('свежесть обновляется с партией, счётчик растёт в течение дня', () => {
  const first = getPulse(new Date('2026-01-15T05:44:00Z'))
  const next = getPulse(new Date('2026-01-15T05:45:00Z'))
  assert.equal(first.batchAge, 44)
  assert.equal(next.batchAge, 0)
  assert.ok(next.freshness > first.freshness)
  assert.ok(getPulse(new Date('2026-01-15T10:00:00Z')).cups > next.cups)
  assert.ok(getPulse(new Date('2026-07-15T10:00:00Z')).temperature > getPulse(new Date('2026-01-15T10:00:00Z')).temperature)
})
