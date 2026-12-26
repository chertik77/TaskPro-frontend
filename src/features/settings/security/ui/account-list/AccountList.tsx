import type { Account } from 'better-auth'

import { Settings } from '@/entities/setting'

import { ACCOUNT_DATA } from '../../config/account-data'
import { AccountConnectionButton } from './AccountConnectionButton'

type AccountListProps = {
  accounts: Account[] | undefined
}

export const AccountList = ({ accounts }: AccountListProps) =>
  ACCOUNT_DATA.map(({ id, icon: Icon, label }) => {
    const account = accounts?.find(account => account.providerId === id)
    const isConnected = !!account

    return (
      <Settings.Item
        key={id}
        className='dark:bg-black-muted bg-white-muted tablet:pr-8 flex
          items-center gap-3 rounded-lg px-4 py-3'>
        <div className='flex w-full items-center gap-3'>
          <Icon className='size-5' />
          <div className='space-y-1'>
            <p>{label}</p>
            {isConnected && (
              <div
                className='text-md flex items-center gap-1 text-black/50
                  dark:text-white/50'>
                <span className='size-2 rounded-full bg-green-500' />
                Connected
              </div>
            )}
          </div>
          <AccountConnectionButton
            isConnected={isConnected}
            providerId={id}
            accountId={account?.id}
          />
        </div>
      </Settings.Item>
    )
  })
