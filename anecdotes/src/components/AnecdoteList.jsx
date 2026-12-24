import { useState } from 'react'
import { useAnecdotes, useAnecdoteActions } from '../store'

const AnecdoteList = () => {
  const anecdotes = useAnecdotes()
  const { vote, remove } = useAnecdoteActions()
  const [pendingId, setPendingId] = useState(null)

  const handleAction = async (action, id) => {
    setPendingId(id)

    try {
      await action(id)
    } finally {
      setPendingId(null)
    }
  }

  const sortedAnecdotes = anecdotes.toSorted(
    (a, b) => b.votes - a.votes
  )

  return (
    <div>
      {sortedAnecdotes.map(anecdote => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button
              disabled={pendingId !== null}
              onClick={() => handleAction(vote, anecdote.id)}
            >
              vote
            </button>
            {anecdote.votes === 0 && (
              <button
                disabled={pendingId !== null}
                onClick={() => handleAction(remove, anecdote.id)}
              >
                delete
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default AnecdoteList
