import { useId, useState } from 'react'
import type { SubmitEvent } from 'react'
import { MAX_POST_LENGTH, PostSchema } from '../schemas/post'
import './NewPostForm.css'

interface NewPostFormProps {
  onCreate: (content: string) => void
}

export function NewPostForm({ onCreate }: NewPostFormProps) {
  const [content, setContent] = useState('')
  const [error, setError] = useState<string | null>(null)
  const fieldId = useId()
  const counterId = `${fieldId}-count`
  const errorId = `${fieldId}-error`

  const remaining = MAX_POST_LENGTH - content.length
  const counterTone = remaining < 0 ? 'is-over' : remaining < 20 ? 'is-warning' : ''
  const counterText = remaining < 0
    ? `${-remaining} caractère${remaining === -1 ? '' : 's'} en trop`
    : `${remaining} caractère${remaining === 1 ? ' restant' : 's restants'}`

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = PostSchema.safeParse({ content })

    if (!result.success) {
      setError(result.error.issues[0].message)
      return
    }

    onCreate(result.data.content)
    setContent('')
    setError(null)
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor={fieldId}>Nouvelle publication</label>
      <textarea
        id={fieldId}
        rows={3}
        value={content}
        aria-invalid={error !== null}
        aria-describedby={error ? `${counterId} ${errorId}` : counterId}
        onChange={(event) => {
          setContent(event.currentTarget.value)
          setError(null)
        }}
      />
      {error && <p id={errorId} className="field__error" role="alert">{error}</p>}
      <div className="post-form__footer">
        <span id={counterId} className={`post-form__counter ${counterTone}`}>{counterText}</span>
        <button className="btn btn--primary" type="submit" disabled={!content.trim()}>Poster</button>
      </div>
    </form>
  )
}
