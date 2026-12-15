import './PostActions.css'

interface PostActionsProps {
  likes: number
  comments: number
  liked: boolean
  onToggleLike: () => void
}

export function PostActions({ likes, comments, liked, onToggleLike }: PostActionsProps) {
  return (
    <footer className="post-actions">
      <button className="post-actions__btn" type="button" aria-pressed={liked} onClick={onToggleLike}>
        <span aria-hidden="true">{liked ? '♥' : '♡'}</span> {likes} J’aime
      </button>
      <span className="post-actions__count">{comments} {comments === 1 ? 'commentaire' : 'commentaires'}</span>
    </footer>
  )
}
