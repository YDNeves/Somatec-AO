import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Carlos Silva",
      company: "TechSolutions Angola",
      content:
        "A Somatec desenvolveu um sistema de gestão para nossa empresa que superou todas as nossas expectativas. A equipe foi extremamente profissional e atenciosa durante todo o processo.",
      rating: 5,
    },
    {
      name: "Maria Fernandes",
      company: "Marketing Digital Luanda",
      content:
        "Contratamos os serviços de marketing digital da Somatec e os resultados foram impressionantes. Nossa presença online aumentou significativamente e as vendas cresceram em mais de 40%.",
      rating: 5,
    },
    {
      name: "João Pereira",
      company: "Comércio Eletrônico Angola",
      content:
        "A plataforma de e-commerce desenvolvida pela Somatec transformou nosso negócio. O sistema é intuitivo, seguro e oferece uma excelente experiência para nossos clientes.",
      rating: 4,
    },
  ]

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            O Que Nossos Clientes Dizem
          </h2>
          <p className="text-gray-700 dark:text-gray-300">
            A satisfação dos nossos clientes é a nossa maior prioridade. Confira alguns depoimentos de empresas que
            confiaram em nossos serviços.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-none shadow-lg">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < testimonial.rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{testimonial.company}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
