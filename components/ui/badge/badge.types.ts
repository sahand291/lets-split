import { VariantProps } from 'class-variance-authority'
import React from 'react'

import { badgeVariants, type IAsChildProp } from '@/components/ui'

export type BadgeProps = React.ComponentProps<'span'> &
  VariantProps<typeof badgeVariants> &
  IAsChildProp
