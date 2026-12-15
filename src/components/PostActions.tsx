import './PostActions.css'

interface PostActionsProps {
  likes: number
  comments: number
}

export function PostActions({ likes, comments }: PostActionsProps) {
  return (
    <footer className="post-actions">
      <button className="post-actions__btn" type="button" disabled>{likes} J’aime</button>
      <span className="post-actions__count">{comments} {comments === 1 ? 'commentaire' : 'commentaires'}</span>
    </footer>
  )
}
