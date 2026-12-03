'use client'

import { Form, FormSwitch } from '@ui-kit.ai/components/react-hook-form'

export default function SwitchWithReactHookFormInvalid() {
  return (
    <Form onSubmit={() => undefined}>
      <FormSwitch
        isInvalid
        label='This is the label'
        name='notifications'
      />
    </Form>
  )
}
