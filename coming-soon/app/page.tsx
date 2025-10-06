import HeroGeometric from "../components/ui/hero-geometric"
import StructuredData from "../components/StructuredData"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Vectoraft - Premium Brand Design & Visual Identity Services",
  description: "Vectoraft delivers exceptional brand design, visual identity, logo design, and creative solutions. Feel the brand, breathe the vision with our expert design services.",
  alternates: {
    canonical: 'https://vectoraft.in',
  },
}

export default function Page() {
  return (
    <>
      <StructuredData />
      <main>
        <HeroGeometric />
      </main>
    </>
  )
}
