interface PostActionsProps {
  likes: number
  comments: number
}

export function PostActions({ likes, comments }: PostActionsProps) {
  return (
    <footer className="post-actions">
      <button type="button" disabled>{likes} J’aime</button>
      <button type="button" disabled>{comments} {comments === 1 ? 'commentaire' : 'commentaires'}</button>
    </footer>
  )
}
