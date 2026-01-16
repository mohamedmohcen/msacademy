"use client"

import type React from "react"
import { useState } from "react"

export default function Cta() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setFormData({ name: "", email: "", phone: "" })
  }

  return (
    <section id="contact" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-background particle-bg particle-pattern">
      <div className="relative max-w-3xl mx-auto z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">Ready for Growth?</h2>
          <p className="text-lg text-foreground/60 text-balance font-light">
            Take the first step toward perpetual investment success. Join our community today.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-card rounded-lg p-8 sm:p-10 border border-border">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div>
              <input
                type="text"
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground placeholder-foreground/40"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground placeholder-foreground/40"
              />
            </div>
            <div>
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground placeholder-foreground/40"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full px-8 py-3 bg-primary text-primary-foreground rounded-full font-bold text-base uppercase tracking-wider hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
          >
            Get Started
          </button>

          <p className="text-sm text-foreground/50 mt-4 text-center">
            We'll be in touch soon to confirm your enrollment
          </p>
        </form>
      </div>
    </section>
  )
}
