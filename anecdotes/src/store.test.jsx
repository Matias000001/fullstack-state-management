// @vitest-environment jsdom
import { it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, render, screen, cleanup } from '@testing-library/react'
import { useAnecdoteStore, useAnecdotes } from './store'
import AnecdoteList from './components/AnecdoteList'
import service from './services/anecdotes'

vi.mock('./services/anecdotes', () => ({
  default: { getAll: vi.fn(), update: vi.fn() }
}))

vi.mock('./notificationStore', () => ({ notify: vi.fn() }))

const store = useAnecdoteStore
const actions = store.getState().actions

const data = [
  { id: '1', content: 'Clean code', votes: 1 },
  { id: '2', content: 'React', votes: 5 },
  { id: '3', content: 'Code review', votes: 3 }
]

beforeEach(() => {
  vi.clearAllMocks()
  store.setState({ anecdotes: structuredClone(data), filter: '' })
})

afterEach(cleanup)

// Exercise 14
it('initializes the store with backend data', async () => {
  store.setState({ anecdotes: [] })
  service.getAll.mockResolvedValueOnce(structuredClone(data))

  await actions.initialize()

  expect(service.getAll).toHaveBeenCalledOnce()
  expect(store.getState().anecdotes).toEqual(data)
})

// Exercise 15
it('returns anecdotes sorted by votes without mutating state', () => {
  const { result } = renderHook(useAnecdotes)

  expect(result.current).toEqual([data[1], data[2], data[0]])
  expect(store.getState().anecdotes).toEqual(data)
})

// Exercise 16
it('shows only matching anecdotes in AnecdoteList', () => {
  actions.setFilter('code')

  render(<AnecdoteList />)

  expect(screen.getByText('Clean code')).toBeTruthy()
  expect(screen.getByText('Code review')).toBeTruthy()
  expect(screen.queryByText('React')).toBeNull()
})

// Exercise 17
it('increments only the selected anecdote by one vote', async () => {
  service.update.mockImplementationOnce(async (id, item) => ({
    ...item, id
  }))

  await actions.vote('1')

  const updated = { ...data[0], votes: 2 }

  expect(service.update).toHaveBeenCalledWith('1', updated)
  expect(store.getState().anecdotes).toEqual([
    updated, data[1], data[2]
  ])
})
