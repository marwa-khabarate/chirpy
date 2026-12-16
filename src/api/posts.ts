export interface ApiUser {
  id: string
  username: string
  displayName: string
  bio: string
  createdAt: string
}

export interface ApiPost {
  id: string
  author: ApiUser
  content: string
  createdAt: string
  likes: number
  likedByMe: boolean
}
