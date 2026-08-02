import { Card } from "@workspace/ui/components/card"

export function AboutSection() {
  return (
    <Card className="p-6 bg-stone-100/40 border-stone-200/80 rounded-2xl shadow-none">
      <div className="flex flex-col sm:flex-row gap-6 items-start">
        {/* Profile Image */}
        <img 
          src="/profile.jpg" 
          alt="Vienne" 
          className="w-28 h-28 sm:w-36 sm:h-36 rounded-xl object-cover shrink-0"
        />
        
        {/* Text Content */}
        <div className="space-y-2">
          <span className="text-xs uppercase font-medium tracking-wider text-stone-500">About me</span>
          <p className="text-sm leading-relaxed text-stone-700">
            IT by day, artist by choice. Currently surviving BSIT at Quezon City University. 
            I have a passion for customizing everything I own, drawing things that inspire me, 
            and admiring the finer things in life—specifically art, design, and beautiful women. 
            I don't just build stuff; I try my best to make it look good.
          </p>
        </div>
      </div>
    </Card>
  )
}