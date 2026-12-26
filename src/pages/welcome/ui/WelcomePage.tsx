import type { Variants } from 'motion/react'

import { useLayoutEffect } from 'react'
import { Link } from '@tanstack/react-router'
import { Google, Microsoft } from '@thesvg/react'
import { domAnimation, LazyMotion, MotionConfig, stagger } from 'motion/react'
import * as m from 'motion/react-m'

import { authClient } from '@/shared/api'
import {
  getBaseUrl,
  resetAppearance,
  setStoredAppearanceActive
} from '@/shared/config'
import { EASE_OUT } from '@/shared/lib'
import { Logo } from '@/shared/ui'

import { PasskeyButton } from './PasskeyButton'
import { SocialButton } from './SocialButton'

const container: Variants = {
  hidden: {},
  show: { transition: { delayChildren: stagger(0.12) } }
}

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT }
  }
}

export const WelcomePage = () => {
  useLayoutEffect(resetAppearance, [])

  const continueWithSocial = async (provider: 'google' | 'microsoft') => {
    // The OAuth callback reloads the app, so the head script needs to know
    // user's theme straight away.
    setStoredAppearanceActive(true)

    await authClient.signIn.social({
      provider,
      callbackURL: getBaseUrl(),
      errorCallbackURL: getBaseUrl() + '?error=oauth_error'
    })
  }

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion='user'>
        <m.div
          variants={container}
          initial='hidden'
          animate='show'
          className='bg-soft-green fixed inset-0 flex min-h-dvh flex-col
            items-center justify-center overflow-y-auto'>
          <m.img
            variants={item}
            animate={{ y: [0, -8, 0] }}
            transition={{
              y: {
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.8
              }
            }}
            className='tablet:size-40.5 size-31'
            src='https://res.cloudinary.com/dmbnnewoy/image/upload/v1733568457/TaskPro/welcome.png'
            alt='User with notebook'
          />
          <m.div
            variants={item}
            className='mt-6 flex items-center gap-3.5 text-white'>
            <Logo className='tablet:size-12 size-10' />
            <h1 className='tablet:text-3xl text-2xl text-black'>Task Pro</h1>
          </m.div>
          <m.p
            variants={item}
            className='tablet:w-118.25 mt-6 mb-8 w-84 text-center text-base
              text-black'>
            Supercharge your productivity and take control of your tasks with
            Task Pro - Don&apos;t wait, start achieving your goals now!
          </m.p>
          <m.div
            variants={item}
            className='space-y-3.5'>
            <SocialButton
              icon={Google}
              provider='google'
              onClick={() => continueWithSocial('google')}
            />
            <SocialButton
              icon={Microsoft}
              provider='microsoft'
              onClick={() => continueWithSocial('microsoft')}
            />
            <PasskeyButton />
            <Link
              to='/auth/signup'
              className='focus-visible:outline-green-light block w-84 rounded-lg
                bg-black py-3.5 text-center text-white focus-visible:outline-2'>
              Registration
            </Link>
            <Link
              to='/auth/signin'
              className='focus-visible:outline-green-light block text-center
                text-black focus-visible:outline-2'>
              Log In
            </Link>
          </m.div>
        </m.div>
      </MotionConfig>
    </LazyMotion>
  )
}
