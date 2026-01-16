export default function About() {
  const features = [
    {
      title: "Expert Analysis",
      description: "Deep market insights and perpetual investment strategies from seasoned professionals",
    },
    {
      title: "Proven Performance",
      description: "Strategies designed to outperform market benchmarks consistently",
    },
    {
      title: "Risk Management",
      description: "Sophisticated approach to portfolio protection and wealth preservation",
    },
    {
      title: "Continuous Growth",
      description: "Adaptive strategies that evolve with market conditions",
    },
  ]

  return (
    <section id="about" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">Why Choose Skal</h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto font-light">
            Premium investment strategies tailored for sustainable future growth
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="p-8 bg-card rounded-lg border border-border hover:border-primary/50 transition-all duration-300 hover:translate-y-[-4px]"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0 text-primary font-bold">
                  {idx + 1}
                </div>
                <div>
                  <h3 className="font-bold text-lg text-foreground mb-2">{feature.title}</h3>
                  <p className="text-foreground/60 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
