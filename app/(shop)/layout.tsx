import Link from 'next/link'
import { ReactNode } from 'react'

import { NavLink } from '@/components/mulecules'
import { Button } from '@/components/ui'

export default function ShopLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <header className="bg-background/80 sticky top-0 z-50 border-b backdrop-blur">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link href="/">
            <span className="text-2xl font-semibold">🪓⌨️</span>
          </Link>

          <nav className="flex items-center gap-4">
            <NavLink href="/">
              <span>خانه</span>
            </NavLink>
            <NavLink href="/keyboards">
              <span>کیبوردها</span>
            </NavLink>
            <NavLink href="/#faq" className="scroll-smooth">
              <span>سوالات متداول</span>
            </NavLink>
            <NavLink href="/blog">
              <span>بلاگ</span>
            </NavLink>
            <Link href="/build">
              <Button size="sm">ساخت</Button>
            </Link>
          </nav>
          <div>
            <Link href="/auth" className="me-2">
              <Button variant="outline">ورود/ثبت‌نام</Button>
            </Link>
            <Button variant="outline" size="icon">
              🛒
            </Button>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer>
        <section>
          <div className="text-muted-foreground container mx-auto text-center">
            <p>all rights reserved by Let&#39;s Split - 2025</p>
          </div>
        </section>
      </footer>
    </>
  )
}
