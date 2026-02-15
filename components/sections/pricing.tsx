import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Check } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    description: 'Perfect for getting started',
    price: '$40',
    period: '/month',
    features: [
      'Up to 5 team members',
      '5 client projects',
      'Priority support',
      'Basic analytics',
      '5GB integrations',
    ],
    icon: '◆',
  },
  {
    name: 'Professional',
    description: 'For growing teams',
    price: '$70',
    period: '/month',
    features: [
      'Up to 25 team members',
      'Unlimited projects',
      '24/7 phone support',
      'Advanced analytics',
      '50GB integrations',
    ],
    icon: '◇',
    featured: true,
  },
  {
    name: 'Premium',
    description: 'For large enterprises',
    price: '$120',
    period: '/month',
    features: [
      'Unlimited team members',
      'Unlimited everything',
      'Dedicated account manager',
      'Custom analytics',
      'Unlimited integrations',
    ],
    icon: '◈',
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 px-4 border-t border-border/40 bg-card/50">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block mb-4">
            <div className="px-4 py-2 rounded-full border border-accent/20 bg-accent/5 text-accent text-sm font-medium">
              Simple, Transparent Pricing
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-balance">
            Plans for every team
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Choose the perfect plan for your needs. Always flexible to scale up or down.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border transition-all duration-300 ${
                plan.featured
                  ? 'border-accent/50 shadow-2xl scale-105 md:scale-110 bg-gradient-to-br from-card to-card/50'
                  : 'border-border/40 bg-card hover:border-accent/20'
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-0 right-0 flex justify-center">
                  <div className="px-4 py-1 rounded-full bg-accent text-white text-xs font-medium">
                    MOST POPULAR
                  </div>
                </div>
              )}

              <div className="p-8">
                {/* Plan Header */}
                <div className="mb-6">
                  <div className="text-2xl mb-2">{plan.icon}</div>
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="mb-8">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground ml-2">{plan.period}</span>
                </div>

                {/* CTA Button */}
                <Button
                  asChild
                  className={`w-full mb-8 transition-all ${
                    plan.featured
                      ? 'gradient-accent text-white hover:opacity-90'
                      : ''
                  }`}
                  variant={plan.featured ? 'default' : 'outline'}
                >
                  <Link href="/signup">Get Started</Link>
                </Button>

                {/* Features List */}
                <div className="space-y-4">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-sm leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Note */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">
            All plans include a 14-day free trial. No credit card required.{' '}
            <Link href="/" className="text-accent hover:underline">
              Compare all features
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
