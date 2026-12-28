import { expect, test } from 'bun:test'
import { fn, type Mock } from '../src/mock'

test('probe: binary recursion depth 2 keeps preorder results', () => {
  const mock: Mock<[number], string> = fn((depth: number): string => {
    if (depth === 0) return 'L'
    return `(${mock(depth - 1)}${mock(depth - 1)})`
  })
  expect(mock(2)).toBe('((LL)(LL))')
  expect(mock.mock.calls).toEqual([[2], [1], [0], [0], [1], [0], [0]])
  const values = mock.mock.results.map((result) => result.value)
  console.log('PROBE preorder values ' + JSON.stringify(values))
  expect(values).toEqual(['((LL)(LL))', '(LL)', 'L', 'L', '(LL)', 'L', 'L'])
})

test('probe: inner completes, clear, inner again, outer returns', () => {
  const mock: Mock<[string], string> = fn((tag: string): string => {
    if (tag !== 'outer') return tag
    mock('before')
    mock.mockClear()
    mock('after')
    return 'outer'
  })
  expect(mock('outer')).toBe('outer')
  console.log('PROBE clear calls ' + JSON.stringify(mock.mock.calls) + ' results ' + JSON.stringify(mock.mock.results))
  expect(mock.mock.calls).toEqual([['after']])
  expect(mock.mock.results).toEqual([{ type: 'return', value: 'after' }])
  expect(mock('next')).toBe('next')
  expect(mock.mock.results).toEqual([{ type: 'return', value: 'after' }, { type: 'return', value: 'next' }])
})

test('probe: sequential non-nested calls unchanged', () => {
  const mock = fn((value: number) => value * 2)
  for (let i = 0; i < 5; i++) mock(i)
  expect(mock.mock.results.map((result) => result.value)).toEqual([0, 2, 4, 6, 8])
})
