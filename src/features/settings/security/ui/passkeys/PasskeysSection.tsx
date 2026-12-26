import type { Passkey } from '@better-auth/passkey/client'

import { Separator } from '@base-ui/react'
import { KeyRoundIcon } from 'lucide-react'

import { Settings } from '@/entities/setting'

import { pluralize } from '@/shared/lib'

import { AddPasskeyButton } from './AddPasskeyButton'
import { AddPasskeyNameDialog } from './AddPasskeyNameDialog'
import { DeletePasskeyAlertDialog } from './DeletePasskeyAlertDialog'
import { EditPasskeyNameDialog } from './EditPasskeyNameDialog'

type PasskeysSectionProps = {
  passkeys: Passkey[] | undefined
}

export const PasskeysSection = ({ passkeys }: PasskeysSectionProps) => {
  const hasPasskeys = !!passkeys?.length

  return (
    <Settings.Item
      className='dark:bg-black-muted bg-white-muted tablet:pr-8 flex flex-col
        rounded-lg px-4 py-5'>
      <div className='flex w-full items-center gap-3'>
        <p>
          {!hasPasskeys
            ? 'No passkeys registered'
            : pluralize(passkeys.length, 'passkey')}
        </p>
        <AddPasskeyButton />
      </div>
      {hasPasskeys && (
        <>
          <Separator
            className='my-1 block h-px w-full bg-black/20 dark:bg-white/20'
          />
          {passkeys.map(passkey => (
            <div
              key={passkey.id}
              className='flex w-full items-center'>
              <KeyRoundIcon className='mr-2 size-5 opacity-50' />
              <p>{passkey.name}</p>
              <div className='ml-auto flex items-center gap-3'>
                <EditPasskeyNameDialog
                  passkeyId={passkey.id}
                  name={passkey.name!}
                />
                <DeletePasskeyAlertDialog passkeyId={passkey.id} />
              </div>
            </div>
          ))}
        </>
      )}
      <AddPasskeyNameDialog />
    </Settings.Item>
  )
}
