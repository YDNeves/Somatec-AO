import Image from "next/image"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"

export default function AboutSection() {
  const highlights = [
    "Equipe especializada em desenvolvimento de software",
    "Soluções personalizadas para cada cliente",
    "Expertise em marketing digital e gestão de redes sociais",
    "Programas de formação tecnológica",
    "Suporte contínuo e atendimento personalizado",
  ]

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 order-2 lg:order-1">
            <div className="max-w-lg">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Sobre a <span className="text-blue-600">Somatec</span>
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                A Somatec é uma empresa angolana especializada em desenvolvimento de software, marketing digital e
                tecnologia. Nossa missão é transformar desafios em oportunidades através de soluções tecnológicas
                inovadoras e estratégias de marketing eficientes.
              </p>
              <p className="text-gray-700 dark:text-gray-300 mb-8">
                Com uma equipe de profissionais qualificados, oferecemos serviços personalizados que atendem às
                necessidades específicas de cada cliente, sempre com foco na excelência e na entrega de resultados
                concretos.
              </p>

              <ul className="space-y-3 mb-8">
                {highlights.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>

              <Button className="bg-blue-600 hover:bg-blue-700 text-white">Conheça Nossa Equipe</Button>
            </div>
          </div>
          <div className="lg:w-1/2 order-1 lg:order-2 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-600 rounded-lg opacity-20"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-600 rounded-lg opacity-20"></div>
              <Image
                src="/images/services.png"
                alt="Somatec Services"
                width={600}
                height={400}
                className="rounded-lg shadow-xl relative z-10"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
