import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function CTASection() {
  return (
    <section className="py-20 px-4 border-t border-border/40">
      <div className="container mx-auto max-w-4xl">
        <div className="relative rounded-3xl border border-accent/20 bg-gradient-to-br from-accent/10 to-accent/5 p-12 md:p-20 text-center overflow-hidden">
          {/* Background gradient accents */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-0 w-72 h-72 bg-accent/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl"></div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-balance">
              Ready to transform your business?
            </h2>
            <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
              Join thousands of teams already using Squill to streamline their workflow and boost productivity.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
              <Button
                size="lg"
                className="gradient-accent text-white hover:opacity-90 w-full sm:w-auto"
                asChild
              >
                <Link href="/signup">Start Free Trial</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto"
                asChild
              >
                <Link href="/">Schedule Demo</Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <p className="text-sm text-muted-foreground pt-4">
              No credit card required • 14-day free trial • Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
