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
  favoritesOnly: boolean
}

export function Feed({ posts, query, currentUserId, toolbar, onToggleLike, favoritesOnly }: FeedProps) {
  return (
    <section className="feed" aria-labelledby="feed-title">
      <h2 id="feed-title">Fil d’actualité</h2>
      {toolbar}
      {posts.length === 0
        ? <p className="feed-empty" role="status">{query ? `Aucun post ne contient « ${query} ».` : favoritesOnly ? 'Aucun favori pour l’instant.' : 'Aucun post pour l’instant.'}</p>
        : posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onToggleLike={onToggleLike && (() => onToggleLike(post.id))}
            currentUserId={currentUserId}
          />
        ))}
    </section>
  )
}
