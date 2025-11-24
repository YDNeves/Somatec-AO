import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjUiPjxwYXRoIGQ9Ik0zNiAxOGMxLjIgMCAyLjEgMSAyLjEgMi4ycy0uOSAyLjItMi4xIDIuMmMtMS4yIDAtMi4xLTEtMi4xLTIuMnMuOS0yLjIgMi4xLTIuMnptLTEyIDEyYzEuMiAwIDIuMSAxIDIuMSAyLjJzLS45IDIuMi0yLjEgMi4yYy0xLjIgMC0yLjEtMS0yLjEtMi4ycy45LTIuMiAyLjEtMi4yem0xMiAwYzEuMiAwIDIuMSAxIDIuMSAyLjJzLS45IDIuMi0yLjEgMi4yYy0xLjIgMC0yLjEtMS0yLjEtMi4ycy45LTIuMiAyLjEtMi4yem0tMTItMTJjMS4yIDAgMi4xIDEgMi4xIDIuMnMtLjkgMi4yLTIuMSAyLjJjLTEuMiAwLTIuMS0xLTIuMS0yLjJzLjktMi4yIDIuMS0yLjJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] bg-repeat"></div>
      </div>

      <div className="container mx-auto px-4 py-20 sm:py-24 lg:py-32 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="lg:w-1/2 text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Transformando desafios em oportunidades
            </h1>
            <p className="text-lg sm:text-xl opacity-90 mb-8 max-w-2xl mx-auto lg:mx-0">
              Na Somatec, desenvolvemos soluções tecnológicas personalizadas e estratégias de marketing digital que
              impulsionam o crescimento do seu negócio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button className="bg-white text-blue-700 hover:bg-gray-100 text-base px-6 py-6 h-auto">
                Nossos Serviços
              </Button>
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white/10 text-base px-6 py-6 h-auto"
              >
                Fale Conosco <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="lg:w-1/2 flex justify-center">
            <div className="relative w-full max-w-md">
              <Image
                src="/images/slogan.png"
                alt="Somatec - Transformando desafios em oportunidades"
                width={500}
                height={500}
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
