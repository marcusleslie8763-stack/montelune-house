import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Gaming } from '@/components/gaming'
import { Retreat } from '@/components/retreat'
import { Membership } from '@/components/membership'
import { SiteFooter } from '@/components/site-footer'
import { AgeGate } from '@/components/age-gate'

export default function Page() {
  return (
    <main className="relative">
      <AgeGate />
      <SiteHeader />
      <Hero />
      <Gaming />
      <Retreat />
      <Membership />
      <SiteFooter />
    </main>
  )
}
