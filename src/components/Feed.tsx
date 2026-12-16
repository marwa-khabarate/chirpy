import type { ReactNode } from 'react'
import type { Post } from '../types'
import { PostCard } from './PostCard'
import './Feed.css'

interface FeedProps {
  posts: Post[]
  query: string
  currentUserId: string
  toolbar: ReactNode
  onToggleLike?: (postId: string) => void
  onDelete?: (postId: string) => void
}

export function Feed({ posts, query, currentUserId, toolbar, onToggleLike, onDelete }: FeedProps) {
  return (
    <section className="feed" aria-labelledby="feed-title">
      <h2 id="feed-title">Fil d’actualité</h2>
      {toolbar}
      {posts.length === 0
        ? <p className="feed-empty" role="status">{query ? `Aucun post ne contient « ${query} ».` : 'Aucun post pour l’instant.'}</p>
        : posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onToggleLike={onToggleLike && (() => onToggleLike(post.id))}
            onDelete={onDelete && post.author.id === currentUserId ? () => onDelete(post.id) : undefined}
          />
        ))}
    </section>
  )
}
