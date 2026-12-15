import { useId } from 'react'
import type { SubmitEvent } from 'react'

export function UncontrolledForm() {
  const inputId = useId()

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = new FormData(event.currentTarget).get('content')
    console.log(typeof value === 'string' ? value : '')
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor={inputId}>Message</label>
      <input id={inputId} name="content" />
      <button type="submit">OK</button>
    </form>
  )
}
