"use client"

import { useState } from "react"

export default function Courses() {
  const [filter, setFilter] = useState("all")

  const courses = [
    {
      id: 1,
      title: "Portfolio Fundamentals",
      category: "free",
      price: "Free",
      duration: "4 weeks",
      image: "📊",
      description: "Essential principles of portfolio construction and asset allocation",
      lessons: 12,
    },
    {
      id: 2,
      title: "Advanced Growth Strategies",
      category: "paid",
      price: "$499",
      duration: "6 weeks",
      image: "📈",
      description: "Advanced techniques for maximizing returns while managing risk",
      lessons: 18,
    },
    {
      id: 3,
      title: "Market Analysis Mastery",
      category: "paid",
      price: "$599",
      duration: "8 weeks",
      image: "🔍",
      description: "Comprehensive guide to technical and fundamental analysis",
      lessons: 24,
    },
    {
      id: 4,
      title: "Risk Management 101",
      category: "free",
      price: "Free",
      duration: "3 weeks",
      image: "🛡️",
      description: "Understanding and managing investment risks effectively",
      lessons: 10,
    },
    {
      id: 5,
      title: "Wealth Building Blueprint",
      category: "paid",
      price: "$449",
      duration: "5 weeks",
      image: "💎",
      description: "Strategic roadmap for building and preserving long-term wealth",
      lessons: 15,
    },
    {
      id: 6,
      title: "Market Psychology",
      category: "free",
      price: "Free",
      duration: "4 weeks",
      image: "🧠",
      description: "Understanding behavioral patterns in financial markets",
      lessons: 14,
    },
  ]

  const filtered = filter === "all" ? courses : courses.filter((c) => c.category === filter)

  return (
    <section id="courses" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-background/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">Our Programs</h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto font-light">
            Choose from premium educational offerings designed for your success
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {[
            { id: "all", label: "All Programs" },
            { id: "free", label: "Free Courses" },
            { id: "paid", label: "Premium Courses" },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 text-sm uppercase tracking-wider ${
                filter === btn.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-border text-foreground/70 hover:bg-border/80"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Courses grid - Updated styling for dark theme */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course) => (
            <div
              key={course.id}
              className="bg-card rounded-lg border border-border hover:border-primary/50 overflow-hidden hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:translate-y-[-4px] flex flex-col"
            >
              {/* Course image */}
              <div className="h-32 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center text-6xl border-b border-border">
                {course.image}
              </div>

              {/* Course content */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="font-bold text-lg text-foreground text-balance flex-grow">{course.title}</h3>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap uppercase tracking-wider ${
                      course.category === "free" ? "bg-primary/20 text-primary" : "bg-primary/30 text-primary"
                    }`}
                  >
                    {course.category === "free" ? "Free" : "Premium"}
                  </span>
                </div>

                <p className="text-foreground/60 text-sm mb-4 flex-grow leading-relaxed">{course.description}</p>

                <div className="flex items-center justify-between text-sm text-foreground/50 mb-4 py-3 border-t border-border">
                  <span>⏱️ {course.duration}</span>
                  <span>📚 {course.lessons} lessons</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">{course.price}</span>
                  <button className="px-4 py-2 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20 text-sm uppercase tracking-wider">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
