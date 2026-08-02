import { Button } from "@workspace/ui/components/button"

export function Navbar() {
  return (
    <nav className="flex items-center justify-between py-6 max-w-5xl mx-auto px-6">
      <span className="text-2xl font-bold tracking-tight text-stone-900">vienne.</span>
      <div className="flex items-center gap-8 text-sm font-medium text-stone-600">
        <a href="#home" className="hover:text-stone-900 transition-colors">Home</a>
        <a href="#projects" className="hover:text-stone-900 transition-colors">Projects</a>
        <a href="#testimonials" className="hover:text-stone-900 transition-colors">Testimonials</a>
        <Button variant="outline" className="rounded-full border-stone-800 text-stone-900 hover:bg-stone-900 hover:text-white transition-colors">
          Get in touch
        </Button>
      </div>
    </nav>
  )
}