import atlasPhoto from '../assets/haut-atlas.jpg'
import type { Post, User } from '../types'

const alice: User = {
  id: 'u-1',
  username: 'alice',
  displayName: 'Alice Martin',
  avatarUrl: '',
  bio: 'Dev front-end.',
}

const bob: User = {
  id: 'u-2',
  username: 'bob',
  displayName: 'Bob Diallo',
  avatarUrl: '',
  bio: 'Data engineer, café serré.',
}

const ines: User = {
  id: 'u-3',
  username: 'ines',
  displayName: 'Inès Amrani',
  avatarUrl: '',
  bio: 'Design et balades dans l’Atlas.',
}

export const users: User[] = [alice, bob, ines]

export const currentUser: User = alice

export const posts: Post[] = [
  {
    id: 'p-5',
    kind: 'image',
    imageUrl: atlasPhoto,
    imageAlt: 'Paysage des montagnes du Haut Atlas au Maroc',
    author: ines,
    content: 'Une pause loin de l’écran, dans les montagnes du Haut Atlas.',
    createdAt: '2026-12-14T11:10:00Z',
    likedByMe: false,
    likes: 24,
    comments: 4,
  },
  {
    id: 'p-4',
    kind: 'text',
    author: alice,
    content: 'J’ai découpé ma première carte de post en trois composants. App.tsx est déjà plus lisible.',
    createdAt: '2026-12-14T10:50:00Z',
    likedByMe: true,
    likes: 15,
    comments: 2,
  },
  {
    id: 'p-3',
    kind: 'text',
    author: ines,
    content: 'Les initiales prennent le relais quand un profil n’a pas encore de photo.',
    createdAt: '2026-12-14T10:05:00Z',
    likedByMe: false,
    likes: 12,
    comments: 1,
  },
  {
    id: 'p-2',
    kind: 'text',
    author: bob,
    content: 'JSX, c’est juste du JavaScript.',
    createdAt: '2026-12-14T09:10:00Z',
    likedByMe: false,
    likes: 7,
    comments: 0,
  },
  {
    id: 'p-1',
    kind: 'text',
    author: alice,
    content: 'Premier post sur Chirpy !',
    createdAt: '2026-12-14T08:30:00Z',
    likedByMe: true,
    likes: 42,
    comments: 3,
  },
]
