export interface User {
  id: string
  username: string
  displayName: string
  avatarUrl: string
  bio: string
}

interface PostFields {
  id: string
  author: User
  content: string
  createdAt: string
  likedByMe: boolean
  likes: number
  comments: number
}

interface TextPost extends PostFields {
  kind: 'text'
}

interface ImagePost extends PostFields {
  kind: 'image'
  imageUrl: string
  imageAlt: string
}

export type Post = TextPost | ImagePost

export type SortMode = 'recent' | 'popular'
