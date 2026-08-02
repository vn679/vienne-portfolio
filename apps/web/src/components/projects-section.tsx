import { Card } from "@workspace/ui/components/card"
import { Button } from "@workspace/ui/components/button"
import { FolderGit2, ChevronRight } from "lucide-react"

export function ProjectsSection() {
  const projects = [
    {
      title: "PICPAC",
      description: "PICPAC is a summer project I design during my break. I collaborated with a friend to finish this project.",
      image: "/project-picpac.png",
      link: "#"
    },
    {
      title: "Frise Up",
      description: "Frise Up is a Web-Based CRM System that I designed for a group project during my sophomore year.",
      image: "/project-friseup.png",
      link: "#"
    }
  ]

  return (
    <section id="projects">
      <Card className="p-6 bg-stone-100/40 border-stone-200/80 rounded-2xl shadow-none space-y-4">
        {/* Section Header */}
        <div className="flex items-center gap-2 text-stone-700 font-medium text-sm">
          <FolderGit2 className="w-4 h-4" />
          <span>Projects</span>
        </div>

        {/* Project Cards Grid */}
        <div className="space-y-4">
          {projects.map((project, idx) => (
            <Card key={idx} className="p-4 bg-[#F7F4EB]/80 border-stone-200/60 rounded-xl shadow-none">
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full sm:w-48 h-28 rounded-lg object-cover bg-stone-200 shrink-0" 
                />
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-stone-900">{project.title}</h3>
                    <Button variant="ghost" size="sm" className="h-auto p-0 text-xs text-stone-600 hover:bg-transparent hover:text-stone-900 gap-1">
                      View <ChevronRight className="w-3 h-3" />
                    </Button>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Card>
    </section>
  )
}