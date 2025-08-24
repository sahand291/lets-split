import { LinkProps } from 'next/link'
import { ComponentProps, PropsWithChildren } from 'react'

type NavLinkProps = PropsWithChildren<LinkProps & ComponentProps<'a'>>

export type { NavLinkProps }
export { NavLink } from './nav-link'
