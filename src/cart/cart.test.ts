import { describe, expect, it } from 'vitest'
import { PRODUCTS } from '../data/products'
import { cartCount, cartReducer, cartTotals, parseCart } from './cart'

describe('cartReducer', () => {
  it('adds to the quantity already in the cart', () => {
    const cart = cartReducer({ 1: 1 }, { type: 'add', id: 1, quantity: 2 })
    expect(cart).toEqual({ 1: 3 })
    expect(cartCount(cart)).toBe(3)
  })

  it('removes a product when its quantity drops to zero', () => {
    expect(cartReducer({ 1: 1, 2: 2 }, { type: 'setQuantity', id: 1, quantity: 0 })).toEqual({ 2: 2 })
  })

  it('empties the cart', () => {
    expect(cartReducer({ 1: 1 }, { type: 'clear' })).toEqual({})
  })
})

describe('cartTotals', () => {
  it('charges nothing for an empty cart', () => {
    expect(cartTotals({}, PRODUCTS)).toEqual({ subtotal: 0, delivery: 0, total: 0 })
  })

  it('charges delivery under $150', () => {
    // one $89 lamp
    expect(cartTotals({ 2: 1 }, PRODUCTS)).toEqual({ subtotal: 89, delivery: 12, total: 101 })
  })

  it('gives free delivery from $150', () => {
    // two $89 lamps
    expect(cartTotals({ 2: 2 }, PRODUCTS)).toEqual({ subtotal: 178, delivery: 0, total: 178 })
  })
})

describe('parseCart', () => {
  it('ignores broken or unexpected saved data', () => {
    expect(parseCart('not json')).toEqual({})
    expect(parseCart('[1,2]')).toEqual({})
    expect(parseCart('{"1":2,"2":-1,"3":"x"}')).toEqual({ 1: 2 })
  })
})
