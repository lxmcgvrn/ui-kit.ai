'use client'

import { Button, FieldError, FieldGroup, Input, Label, TextField } from '@ui-kit.ai/components'
import { LucideAtSign } from 'lucide-react'
import { useState } from 'react'

export default function FormOtherState() {
  const [email, setEmail] = useState('')
  const [isTouched, setIsTouched] = useState(false)
  const [submitted, setSubmitted] = useState<string>()

  const error = isTouched ? getEmailError(email) : undefined

  return (
    <form
      className='flex flex-col gap-4'
      onSubmit={(event) => {
        event.preventDefault()
        setIsTouched(true)
        if (getEmailError(email) === undefined) setSubmitted(email)
      }}
    >
      <TextField
        isInvalid={error !== undefined}
        name='email'
        onBlur={() => {
          setIsTouched(true)
        }}
        onChange={setEmail}
        validationBehavior='aria'
        value={email}
      >
        <Label>Email address</Label>
        <FieldGroup>
          <Input
            icon={<LucideAtSign />}
            isBorderless
            placeholder='Enter your email address'
          />
        </FieldGroup>
        <FieldError>{error}</FieldError>
      </TextField>

      <Button
        className='self-end'
        type='submit'
      >
        Submit
      </Button>

      {submitted !== undefined && <p className='text-sm'>Submitted {submitted}</p>}
    </form>
  )
}

function getEmailError(email: string): string | undefined {
  if (email === '') return 'Email address is required'
  if (!email.includes('@')) return 'Enter a valid email address'
  return undefined
}
