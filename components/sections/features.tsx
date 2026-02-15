import { BarChart3, Lock, Zap, Users, Settings, TrendingUp } from 'lucide-react'

const features = [
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Get detailed insights into your business with our powerful analytics dashboard and real-time reporting.',
  },
  {
    icon: Lock,
    title: 'Enterprise Security',
    description: 'Bank-level security with end-to-end encryption and compliance with international standards.',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized for performance with sub-second load times and smooth interactions.',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Work together seamlessly with real-time collaboration features and team management.',
  },
  {
    icon: Settings,
    title: 'Customizable',
    description: 'Fully customizable interface that adapts to your workflow and preferences.',
  },
  {
    icon: TrendingUp,
    title: 'Growth Tracking',
    description: 'Monitor your growth metrics and track progress toward your business goals.',
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-4 border-t border-border/40">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-balance">
            Powerful Features
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Everything you need to manage your business in one beautiful interface
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="group p-6 rounded-2xl border border-border/40 bg-card hover:border-accent/40 hover:shadow-lg transition-all duration-300"
              >
                <div className="mb-4 inline-block p-3 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
