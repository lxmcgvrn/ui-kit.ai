'use client'

import { Form, FormSwitch } from '@ui-kit.ai/components/react-hook-form'

export default function SwitchWithReactHookForm() {
  return (
    <Form onSubmit={() => undefined}>
      <FormSwitch
        description='Optional description'
        label='This is the label'
        name='notifications'
      />
    </Form>
  )
}
