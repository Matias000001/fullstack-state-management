import { create } from 'zustand'
import anecdoteService from './services/anecdotes'
import { notify } from './notificationStore'

export const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],
  filter: '',

  actions: {
    initialize: async () => {
      const anecdotes = await anecdoteService.getAll()
      set({ anecdotes })
    },

    vote: async id => {
      const anecdote = get().anecdotes.find(a => a.id === id)

      const updated = await anecdoteService.update(id, {
        ...anecdote,
        votes: anecdote.votes + 1
      })

      set(state => ({
        anecdotes: state.anecdotes.map(a =>
          a.id === id ? updated : a
        )
      }))

      notify(`you voted '${updated.content}'`)
    },

    add: async content => {
      const anecdote = await anecdoteService.createNew(content)

      set(state => ({
        anecdotes: state.anecdotes.concat(anecdote)
      }))

      notify(`you created '${anecdote.content}'`)
    },

       remove: async id => {
      const anecdote = get().anecdotes.find(a => a.id === id)

      if (!anecdote || anecdote.votes !== 0) return

      await anecdoteService.remove(id)

      set(state => ({
        anecdotes: state.anecdotes.filter(a => a.id !== id)
      }))
    },

    setFilter: value => set({ filter: value })
  }
}))

export const useAnecdotes = () => {
  const anecdotes = useAnecdoteStore(state => state.anecdotes)
  const filter = useAnecdoteStore(state => state.filter)

  return anecdotes.filter(anecdote =>
    anecdote.content.toLowerCase().includes(filter.toLowerCase())
  ).toSorted((a, b) => b.votes - a.votes)
}

export const useAnecdoteActions = () =>
  useAnecdoteStore(state => state.actions)
