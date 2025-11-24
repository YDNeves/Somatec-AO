import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Award, Focus, Clock, Star } from "lucide-react"

export default function ValuesSection() {
  const values = [
    {
      icon: <Target className="h-8 w-8 text-blue-600" />,
      title: "Consistência",
      description: "Mantemos padrões consistentes em todos os nossos projetos e serviços.",
    },
    {
      icon: <Clock className="h-8 w-8 text-blue-600" />,
      title: "Disciplina",
      description: "Seguimos processos rigorosos para garantir a qualidade e pontualidade.",
    },
    {
      icon: <Focus className="h-8 w-8 text-blue-600" />,
      title: "Foco",
      description: "Concentramos nossos esforços nas necessidades específicas de cada cliente.",
    },
    {
      icon: <Award className="h-8 w-8 text-blue-600" />,
      title: "Determinação",
      description: "Persistimos até encontrar as melhores soluções para os desafios.",
    },
    {
      icon: <Star className="h-8 w-8 text-blue-600" />,
      title: "Excelência",
      description: "Buscamos a excelência em tudo o que fazemos, como um hábito constante.",
    },
  ]

  return (
    <section className="py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">Nossos Valores</h2>
          <p className="text-gray-700 dark:text-gray-300">
            Na Somatec, acreditamos que a excelência não é um ato único, mas um hábito constante. Nossos valores
            fundamentais guiam todas as nossas ações e decisões.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {values.map((value, index) => (
            <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{value.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <div className="relative max-w-lg">
            <div className="absolute inset-0 bg-blue-600 opacity-10 rounded-lg transform rotate-3"></div>
            <Image
              src="/images/target-values.png"
              alt="Valores Somatec"
              width={600}
              height={400}
              className="rounded-lg shadow-lg relative"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
