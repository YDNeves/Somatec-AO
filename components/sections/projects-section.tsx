import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"

export default function ProjectsSection() {
  const projects = [
    {
      title: "Sistema de Gestão Empresarial",
      category: "Desenvolvimento de Software",
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Campanha de Marketing Digital",
      category: "Marketing",
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Plataforma de E-commerce",
      category: "Desenvolvimento Web",
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Aplicativo Móvel",
      category: "Desenvolvimento Mobile",
      image: "/placeholder.svg?height=400&width=600",
    },
  ]

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">Projetos Recentes</h2>
          <p className="text-gray-700 dark:text-gray-300">
            Conheça alguns dos nossos projetos mais recentes e descubra como podemos ajudar sua empresa a alcançar seus
            objetivos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-all group">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-blue-600 opacity-0 group-hover:opacity-20 transition-opacity"></div>
              </div>
              <CardContent className="p-6">
                <div className="text-sm font-medium text-blue-600 mb-2">{project.category}</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{project.title}</h3>
                <Button variant="link" className="p-0 text-blue-600 hover:text-blue-700 font-medium">
                  Ver Detalhes <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">Ver Todos os Projetos</Button>
        </div>
      </div>
    </section>
  )
}
