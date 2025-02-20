import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from '@/shadcn/ui/button'
import { cn } from '@/utils/shadcn'
import { HeroSvg } from '../icons/home'
import { Container } from '../containers'

export default function LandingHero() {
  return (
    <Container className=" bg-white">
      <div className="border-b">
        <div className="container py-2">
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
           ✨ Find Remote Tech &
           Startup Jobs Worldwide.
            <Link href="https://bestopenjobs.com/" target='_blank' className="inline-flex items-center gap-1 text-foreground hover:opacity-90">
              Bestopenjobs.com
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="container relative pt-16">
        <div className="mx-auto space-y-8">
          <div className="space-y-6 text-start">
            <h1 className="text-3xl font-bold tracking-tight text-[#1f2937] lg:text-5xl">
              Discover the Best SaaS Products.
            </h1>
            <div id='content' className="space-y-2 text-lg md:text-xl text-muted-foreground ">
              <p>Your one-stop directory for top SaaS solutions.</p>
              <p>Explore, compare, and choose the best products for your business.</p>
            </div>
            <div className='my-5'>
              <Link href="/#content" >
                <Button size="lg" className="h-12 bg-[#eff6ff] text-[#1f2937] hover:bg-[#eff6ff]/90 hover:border  text-base">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center gap-2 text-lg text-muted-foreground">
            <div className="h-2 w-2 rounded-full bg-blue-400" />
            <p className='text-sm md:text-lg'>Over 500 + SaaS products listed and reviewed.</p>
          </div>

          {/* Graph Visualization */}
          {/* <HeroSvg /> */}
        </div>
      </section>
    </Container>
  )
}
