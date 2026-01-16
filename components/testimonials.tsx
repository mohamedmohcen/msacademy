export default function Testimonials() {
  const testimonials = [
    {
      name: "James Mitchell",
      role: "Entrepreneur",
      feedback:
        "Skal's strategies transformed my approach to investment. I've seen remarkable returns while maintaining controlled risk.",
      rating: 5,
    },
    {
      name: "Sarah Chen",
      role: "Financial Advisor",
      feedback:
        "The advanced analysis techniques I learned are now core to my client advisory. Absolutely exceptional content.",
      rating: 5,
    },
    {
      name: "Marcus Williams",
      role: "Portfolio Manager",
      feedback:
        "Professional-grade education that delivers tangible results. Skal sets the standard for investment education.",
      rating: 5,
    },
  ]

  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">Success Stories</h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto font-light">
            Hear from our community of successful investors and students
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="p-6 bg-card rounded-lg border border-border hover:border-primary/50 transition-all duration-300"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-lg text-primary">
                    ★
                  </span>
                ))}
              </div>

              {/* Feedback */}
              <p className="text-foreground/80 mb-4 leading-relaxed text-balance text-sm">"{testimonial.feedback}"</p>

              {/* Author */}
              <div className="pt-4 border-t border-border">
                <p className="font-bold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-foreground/60">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
