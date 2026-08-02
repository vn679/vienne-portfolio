export function HeroSection() {
  return (
    <section id="home" className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-12">
      {/* Left Character Mascot */}
      <div className="flex justify-center md:justify-start">
        <img 
          src="/assets/hero-mascot.png" 
          alt="Vienne" 
          className="w-72 h-72 md:w-96 md:h-96 object-contain"
        />
      </div>

      {/* Right Greeting */}
      <div className="space-y-3 text-center md:text-left">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-stone-900">
          Hello. <br />
          <span className="font-semibold">I'm Vienne!</span>
        </h1>
        <p className="text-stone-600 max-w-sm mx-auto md:mx-0 text-sm leading-relaxed">
          A beginner UI/UX Designer and an aspiring Full-stack Developer based in the Philippines.
        </p>
      </div>
    </section>
  )
}