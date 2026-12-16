import { useState } from 'react'
import { useDeletePost } from '../hooks/useDeletePost'
import { useToggleFavorite } from '../hooks/useToggleFavorite'
import type { Post } from '../types'
import { EditPostForm } from './EditPostForm'
import { PostActions } from './PostActions'
import { PostBody } from './PostBody'
import { PostHeader } from './PostHeader'
import './PostCard.css'

interface PostCardProps {
  post: Post
  currentUserId: string
  onToggleLike?: () => void
}

export function PostCard({ post, currentUserId, onToggleLike }: PostCardProps) {
  const [editing, setEditing] = useState(false)
  const deletion = useDeletePost()
  const favorite = useToggleFavorite()
  const isOwnPost = post.author.id === currentUserId
  const interacting = editing || deletion.isPending

  return (
    <article className="post-card">
      <PostHeader author={post.author} createdAt={post.createdAt} />
      {editing
        ? <EditPostForm postId={post.id} content={post.content} onClose={() => setEditing(false)} />
        : <PostBody content={post.content} />}
      <PostActions likes={post.likes} liked={post.likedByMe} onToggleLike={onToggleLike}>
        <button
          type="button"
          className="post-actions__btn"
          aria-pressed={post.favoritedByMe}
          disabled={!currentUserId || favorite.isPending || deletion.isPending}
          onClick={() => favorite.mutate(post.id)}
        >
          Favori
        </button>
        {isOwnPost && (
          <div className="post-card__owner-actions">
            <button type="button" className="post-actions__btn" disabled={interacting} onClick={() => setEditing(true)}>
              Modifier
            </button>
            <button type="button" className="post-actions__btn post-actions__delete" disabled={interacting} onClick={() => deletion.mutate(post.id)}>
              Supprimer
            </button>
          </div>
        )}
      </PostActions>
      {favorite.error && <p className="field__error" role="alert">{favorite.error.message}</p>}
      {deletion.error && <p className="field__error" role="alert">{deletion.error.message}</p>}
    </article>
  )
}
