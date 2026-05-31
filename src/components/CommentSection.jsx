import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'
import Icon from './Icon.jsx'

function CommentSection({ songId }) {
  const [message, setMessage] = useState('')
  const { isLoggedIn, user } = useAuth()
  const { addComment, comments } = useLibrary()
  const songComments = comments[songId] ?? []

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!isLoggedIn) return
    addComment(songId, message, user)
    setMessage('')
  }

  return (
    <section className="space-y-4">
      <div>
        <p className="text-[11px] font-bold uppercase text-orange-200/70">
          Listener Notes
        </p>
        <h2 className="mt-2 text-2xl font-black text-white">Comments</h2>
      </div>

      {isLoggedIn ? (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Add a comment"
            className="h-12 min-w-0 flex-1 rounded-lg border border-white/10 bg-white/[0.045] px-4 text-sm text-white outline-none transition placeholder:text-stone-500 focus:border-orange-300/50 focus:bg-white/[0.07]"
          />
          <button
            type="submit"
            className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-orange-300 to-orange-600 text-black transition hover:brightness-110"
            aria-label="Post comment"
            title="Post comment"
          >
            <Icon name="send" className="h-5 w-5" />
          </button>
        </form>
      ) : (
        <div className="rounded-lg border border-white/10 bg-white/[0.035] p-4 text-sm text-stone-300">
          <Link to="/login" className="font-bold text-orange-200 hover:text-white">
            Login
          </Link>{' '}
          to comment on this track.
        </div>
      )}

      <div className="space-y-3">
        {songComments.length ? (
          songComments.map((comment) => (
            <article
              key={comment.id}
              className="rounded-lg border border-white/10 bg-white/[0.035] p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-bold text-white">{comment.author}</p>
                <p className="text-xs text-stone-500">
                  {new Date(comment.createdAt).toLocaleDateString()}
                </p>
              </div>
              <p className="mt-2 text-sm leading-6 text-stone-300">
                {comment.text}
              </p>
            </article>
          ))
        ) : (
          <div className="rounded-lg border border-dashed border-white/12 bg-white/[0.025] px-4 py-8 text-center text-sm text-stone-500">
            No comments yet
          </div>
        )}
      </div>
    </section>
  )
}

export default CommentSection
