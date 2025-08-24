import React from 'react'
import { type VariantProps } from 'class-variance-authority'
import { buttonVariants, type IAsChildProp } from '@/components/ui'

export type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> &
  IAsChildProp
