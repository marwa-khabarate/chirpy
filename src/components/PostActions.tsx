import './PostActions.css'

interface PostActionsProps {
  likes: number
  comments: number
  liked: boolean
  onToggleLike?: () => void
  onDelete?: () => void
}

export function PostActions({ likes, comments, liked, onToggleLike, onDelete }: PostActionsProps) {
  return (
    <footer className="post-actions">
      <button className="post-actions__btn" type="button" disabled={!onToggleLike} aria-pressed={liked} onClick={onToggleLike}>
        <span aria-hidden="true">{liked ? '♥' : '♡'}</span> {likes} J’aime
      </button>
      <span className="post-actions__count">{comments} {comments === 1 ? 'commentaire' : 'commentaires'}</span>
      {onDelete && (
        <button className="post-actions__btn post-actions__delete" type="button" onClick={onDelete}>Supprimer</button>
      )}
    </footer>
  )
}
