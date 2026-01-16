export default function WhyUs() {
  const reasons = [
    {
      title: "Proven Track Record",
      description: "Strategies with consistent performance metrics and transparent results",
    },
    {
      title: "Expert Mentorship",
      description: "Learn directly from industry veterans with decades of market experience",
    },
    {
      title: "Real-World Application",
      description: "Case studies and practical examples from actual market scenarios",
    },
    {
      title: "Continuous Support",
      description: "Dedicated support team available to guide your investment journey",
    },
    {
      title: "Exclusive Community",
      description: "Connect with like-minded investors and growth-focused professionals",
    },
    {
      title: "Premium Quality",
      description: "Uncompromising standards in content, instruction, and customer experience",
    },
  ]

  return (
    <section id="why-us" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-background particle-pattern">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">Why Skal</h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto font-light">
            What sets us apart in premium investment education
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, idx) => (
            <div
              key={idx}
              className="p-6 bg-card rounded-lg border border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center flex-shrink-0 text-primary-foreground font-bold text-sm">
                  {idx + 1}
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-2">{reason.title}</h3>
                  <p className="text-foreground/60 text-sm leading-relaxed">{reason.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
