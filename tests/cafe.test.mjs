import test from 'node:test'
import assert from 'node:assert/strict'
import { calculateCoffeePrice, menu } from '../src/data/cafe.ts'

test('стоимость кофе учитывает объём, молоко, сироп и добавки', () => {
  assert.equal(calculateCoffeePrice(0, 0, 0, []), 240)
  assert.equal(calculateCoffeePrice(2, 2, 1, [0, 1]), 520)
})

test('позиции меню имеют уникальные идентификаторы и положительные цены', () => {
  assert.equal(new Set(menu.map(item => item.id)).size, menu.length)
  assert.ok(menu.every(item => item.price > 0))
})
