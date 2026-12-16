import { useId, useState } from 'react'
import type { SubmitEvent } from 'react'
import { useEditPost } from '../hooks/useEditPost'
import { MAX_POST_LENGTH, PostSchema } from '../schemas/post'
import { Field } from './Field'

interface EditPostFormProps {
  postId: string
  content: string
  onClose: () => void
}

export function EditPostForm({ postId, content, onClose }: EditPostFormProps) {
  const [draft, setDraft] = useState(content)
  const [validationError, setValidationError] = useState<string | null>(null)
  const id = useId()
  const edit = useEditPost(postId)
  const error = validationError ?? edit.error?.message

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (edit.isPending) return

    const result = PostSchema.safeParse({ content: draft })
    if (!result.success) {
      setValidationError(result.error.issues[0].message)
      return
    }

    edit.mutate(result.data.content, { onSuccess: onClose })
  }

  return (
    <form className="post-edit" onSubmit={submit} noValidate>
      <Field id={id} label="Modifier la publication" hint={`${MAX_POST_LENGTH} caractères maximum`} error={error}>
        <textarea
          id={id}
          rows={3}
          value={draft}
          disabled={edit.isPending}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-hint ${id}-error` : `${id}-hint`}
          onChange={(event) => {
            setDraft(event.currentTarget.value)
            setValidationError(null)
            edit.reset()
          }}
        />
      </Field>
      <div className="post-edit__buttons">
        <button type="submit" className="btn btn--primary btn--sm" disabled={edit.isPending}>Enregistrer</button>
        <button type="button" className="btn btn--outline btn--sm" disabled={edit.isPending} onClick={onClose}>Annuler</button>
      </div>
    </form>
  )
}
