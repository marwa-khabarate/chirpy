import { useId, useState } from 'react'
import type { KeyboardEvent, SubmitEvent } from 'react'
import { MAX_POST_LENGTH, PostSchema } from '../schemas/post'
import { Field } from './Field'
import './NewPostForm.css'

interface NewPostFormProps {
  onCreate: (content: string) => Promise<void>
  pending: boolean
}

export function NewPostForm({ onCreate, pending }: NewPostFormProps) {
  const [content, setContent] = useState('')
  const [error, setError] = useState<string | null>(null)
  const fieldId = useId()
  const counterId = `${fieldId}-count`
  const hintId = `${fieldId}-hint`
  const errorId = `${fieldId}-error`

  const remaining = MAX_POST_LENGTH - content.length
  const counterTone = remaining < 0 ? 'is-over' : remaining < 20 ? 'is-warning' : ''
  const counterText = remaining < 0
    ? `${-remaining} caractère${remaining === -1 ? '' : 's'} en trop`
    : `${remaining} caractère${remaining === 1 ? ' restant' : 's restants'}`

  async function publish() {
    if (pending) return
    const result = PostSchema.safeParse({ content })

    if (!result.success) {
      setError(result.error.issues[0].message)
      return
    }

    try {
      await onCreate(result.data.content)
      setContent('')
      setError(null)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Publication impossible')
    }
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    void publish()
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey) && !event.nativeEvent.isComposing) {
      event.preventDefault()
      if (!event.repeat) void publish()
    }
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <Field id={fieldId} label="Nouvelle publication" hint={`${MAX_POST_LENGTH} caractères maximum`} error={error}>
        <textarea
          id={fieldId}
          rows={3}
          disabled={pending}
          value={content}
          aria-invalid={error !== null}
          aria-describedby={error ? `${hintId} ${counterId} ${errorId}` : `${hintId} ${counterId}`}
          onChange={(event) => {
            setContent(event.currentTarget.value)
            setError(null)
          }}
          onKeyDown={handleKeyDown}
        />
      </Field>
      <div className="post-form__footer">
        <span id={counterId} className={`post-form__counter ${counterTone}`}>{counterText}</span>
        <button className="btn btn--primary" type="submit" disabled={pending || !content.trim()}>{pending ? 'Envoi…' : 'Poster'}</button>
      </div>
    </form>
  )
}
