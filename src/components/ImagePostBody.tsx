import { PostBody } from './PostBody'

interface ImagePostBodyProps {
  content: string
  imageUrl: string
  imageAlt: string
}

export function ImagePostBody({ content, imageUrl, imageAlt }: ImagePostBodyProps) {
  return (
    <div className="post-body">
      <PostBody content={content} />
      <img className="post-image" src={imageUrl} alt={imageAlt} />
    </div>
  )
}
