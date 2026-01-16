import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import Courses from "@/components/courses"
import WhyUs from "@/components/why-us"
import Testimonials from "@/components/testimonials"
import Cta from "@/components/cta"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="w-full">
      <Header />
      <Hero />
      <About />
      <Courses />
      <WhyUs />
      <Testimonials />
      <Cta />
      <Footer />
    </main>
  )
}
