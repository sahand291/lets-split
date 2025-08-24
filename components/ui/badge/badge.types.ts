import React from 'react'
import { badgeVariants, type IAsChildProp } from '@/components/ui'
import { VariantProps } from 'class-variance-authority'

export type BadgeProps = React.ComponentProps<'span'> &
  VariantProps<typeof badgeVariants> &
  IAsChildProp
