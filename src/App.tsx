import { Features } from './components/Features'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'

export default function App() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-50">
      <Header />
      <main className="mx-auto max-w-6xl px-6 lg:px-10">
        <Hero />
        <Features />
      </main>
      <Footer />
    </div>
  )
}
