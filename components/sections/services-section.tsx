import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Code, BarChart3, Globe, Cpu, GraduationCap, ChevronRight } from "lucide-react"

export default function ServicesSection() {
  const services = [
    {
      icon: <Code className="h-10 w-10 text-blue-600" />,
      title: "Desenvolvimento de Software",
      description:
        "Criamos soluções de software personalizadas que atendem às necessidades específicas do seu negócio, com tecnologia de ponta e suporte contínuo.",
    },
    {
      icon: <Globe className="h-10 w-10 text-blue-600" />,
      title: "Marketing Digital",
      description:
        "Oferecemos serviços completos de marketing digital, incluindo SEO, campanhas pagas e gestão de redes sociais para aumentar sua presença online.",
    },
    {
      icon: <BarChart3 className="h-10 w-10 text-blue-600" />,
      title: "Análise de Dados",
      description:
        "Transformamos dados em insights valiosos para ajudar sua empresa a tomar decisões estratégicas baseadas em informações concretas.",
    },
    {
      icon: <Cpu className="h-10 w-10 text-blue-600" />,
      title: "Segurança Cibernética",
      description:
        "Protegemos seus sistemas e dados com soluções avançadas de segurança cibernética, garantindo a integridade das suas informações.",
    },
    {
      icon: <GraduationCap className="h-10 w-10 text-blue-600" />,
      title: "Formação Tecnológica",
      description:
        "Oferecemos programas de formação e treinamento em tecnologia, abrangendo temas como desenvolvimento de software, análise de dados e segurança.",
    },
  ]

  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">Nossos Serviços</h2>
          <p className="text-gray-700 dark:text-gray-300">
            Oferecemos uma ampla gama de serviços de tecnologia e marketing para ajudar sua empresa a crescer e se
            destacar no mercado digital.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-all hover:translate-y-[-5px]">
              <CardHeader className="pb-2">
                <div className="mb-4">{service.icon}</div>
                <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 dark:text-gray-400 text-base">
                  {service.description}
                </CardDescription>
                <Button variant="link" className="p-0 mt-4 text-blue-600 hover:text-blue-700 font-medium">
                  Saiba mais <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-6 h-auto text-base">
            Ver Todos os Serviços
          </Button>
        </div>
      </div>
    </section>
  )
}
