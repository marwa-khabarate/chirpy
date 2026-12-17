import { useParams } from 'react-router'
import { Avatar } from '../components/Avatar'
import { Header } from '../components/Header'
import { Layout } from '../components/Layout'
import { PostCard } from '../components/PostCard'
import { useAuth } from '../context/AuthContext'
import { usePosts } from '../hooks/usePosts'
import { useToggleLike } from '../hooks/useToggleLike'
import './ProfilePage.css'

export function ProfilePage() {
  const { username = '' } = useParams<'username'>()
  const { user } = useAuth()
  const { data, isPending, error, refetch } = usePosts()
  const like = useToggleLike()
  const handle = username.toLowerCase()
  const posts = data?.filter((post) => post.author.username.toLowerCase() === handle) ?? []
  const author = posts[0]?.author ?? (user?.username === handle ? user : undefined)
  const likes = posts.reduce((sum, post) => sum + post.likes, 0)

  return (
    <Layout header={<Header />}>
      <section className="profile" aria-labelledby="profile-title">
        <div className="profile__identity">
          {author && <Avatar user={author} size={64} />}
          <div>
            <h1 id="profile-title">{author?.displayName ?? `@${username}`}</h1>
            {author && <p className="profile__handle">@{author.username}</p>}
            {author?.bio && <p>{author.bio}</p>}
          </div>
        </div>
        {data && (
          <p className="profile__stats">
            {posts.length} {posts.length === 1 ? 'publication' : 'publications'} · {likes} J’aime reçus
          </p>
        )}
      </section>
      <section className="feed" aria-labelledby="profile-posts">
        <h2 id="profile-posts">Publications</h2>
        {like.error && <p role="alert">{like.error.message}</p>}
        {isPending && <p role="status">Chargement…</p>}
        {error && (
          <div>
            <p role="alert">{error.message}</p>
            <button className="btn btn--outline" type="button" onClick={() => { void refetch() }}>Réessayer</button>
          </div>
        )}
        {data && posts.length === 0 && <p className="feed-empty">Aucun post pour l’instant.</p>}
        {posts.map((post) => (
          <PostCard key={post.id} post={post} currentUserId={user?.id ?? ''}
            onToggleLike={user && !like.isPending ? () => like.mutate(post.id) : undefined} />
        ))}
      </section>
    </Layout>
  )
}
