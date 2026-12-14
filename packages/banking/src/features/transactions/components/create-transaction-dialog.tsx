import { zodResolver } from '@hookform/resolvers/zod'
import {
    Alert,
    Button,
    Dialog,
    DialogCloseButton,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogModal,
    DialogModalOverlay,
    DialogTitle,
    DialogTrigger,
    Form,
    FormNumberField,
    FormSelect,
    FormSubmitButton,
    FormTextField,
    Input,
    Label,
    SelectButton,
} from '@ui-kit.ai/components'
import { PlusIcon, TriangleAlertIcon } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { z } from 'zod'

import type { Account } from '~/types/api'

import { useAccounts } from '~/features/accounts/api/get-accounts'
import {
    createTransactionInputSchema,
    useCreateTransaction,
} from '~/features/transactions/api/create-transaction'
import { formatMoney } from '~/utils/format'

/** Same rules as the API, but the amount is in major units. */
const schema = createTransactionInputSchema.extend({
    // An untouched field gives `undefined`, and a cleared one `null`.
    amount: z
        .number({ invalid_type_error: 'Enter an amount', required_error: 'Enter an amount' })
        .positive('Enter an amount above zero'),
})

type FieldValues = z.infer<typeof schema>

const FORM_OPTIONS = {
    defaultValues: { account_id: '', beneficiary: { iban: '', name: '' }, external_reference: '' },
    resolver: zodResolver(schema),
}

/** Opens a dialog to pay an account at another bank from one of the accounts. */
export function CreateTransactionDialog() {
    return (
        <DialogTrigger>
            <Button slotLeft={<PlusIcon />}>New payment</Button>
            <DialogModalOverlay>
                <DialogModal>
                    <Dialog width='md'>
                        {({ close }) => <CreateTransactionForm onCreated={close} />}
                    </Dialog>
                </DialogModal>
            </DialogModalOverlay>
        </DialogTrigger>
    )
}

function CreateTransactionForm({ onCreated }: { onCreated: () => void }) {
    const navigate = useNavigate()
    const { data: accounts = [] } = useAccounts()
    const { isError, mutateAsync } = useCreateTransaction()
    const [accountId, setAccountId] = useState<null | number | string>(null)

    const currency = accounts.find((account) => account.id === accountId)?.currency ?? 'USD'

    const onSubmit = async (values: FieldValues) => {
        try {
            const created = await mutateAsync({
                ...values,
                amount: Math.round(values.amount * 100),
            })
            onCreated()
            void navigate(`/transactions/${created.id}`)
        } catch {
            // `isError` renders the alert.
        }
    }

    return (
        <>
            <DialogHeader>
                <DialogTitle>New payment</DialogTitle>
                <DialogCloseButton />
            </DialogHeader>
            <Form<FieldValues>
                className='flex min-h-0 flex-col'
                onSubmit={onSubmit}
                options={FORM_OPTIONS}
            >
                <DialogContent>
                    {isError ? (
                        <Alert
                            className='mb-4'
                            icon={<TriangleAlertIcon />}
                            intent='error'
                            text='The payment could not be created. Try again.'
                        />
                    ) : null}
                    <FormSelect
                        className='mb-4'
                        items={accounts.map(toAccountItem)}
                        name='account_id'
                        onChange={setAccountId}
                    >
                        <Label>From account</Label>
                        <SelectButton />
                    </FormSelect>
                    <FormTextField
                        className='mb-4'
                        name='beneficiary.name'
                    >
                        <Label>Beneficiary</Label>
                        <Input />
                    </FormTextField>
                    <FormTextField
                        className='mb-4'
                        name='beneficiary.iban'
                    >
                        <Label>Beneficiary IBAN</Label>
                        <Input />
                    </FormTextField>
                    <FormNumberField
                        className='mb-4'
                        formatOptions={{ currency, style: 'currency' }}
                        name='amount'
                    >
                        <Label>Amount</Label>
                        <Input />
                    </FormNumberField>
                    <FormTextField name='external_reference'>
                        <Label>Reference</Label>
                        <Input />
                    </FormTextField>
                </DialogContent>
                <DialogFooter>
                    <FormSubmitButton className='ml-auto'>Send</FormSubmitButton>
                </DialogFooter>
            </Form>
        </>
    )
}

/** An account as a select option, with its balance under its name. */
function toAccountItem(account: Account) {
    return {
        description: formatMoney(account.balance, account.currency),
        id: account.id,
        textValue: account.name,
    }
}
