import type { ReactNode } from 'react'
import './PostActions.css'

interface PostActionsProps {
  likes: number
  liked: boolean
  onToggleLike?: () => void
  children?: ReactNode
}

export function PostActions({ likes, liked, onToggleLike, children }: PostActionsProps) {
  return (
    <footer className="post-actions">
      <button className="post-actions__btn" type="button" disabled={!onToggleLike} aria-pressed={liked} onClick={onToggleLike}>
        <span aria-hidden="true">{liked ? '♥' : '♡'}</span> {likes} J’aime
      </button>
      {children}
    </footer>
  )
}
