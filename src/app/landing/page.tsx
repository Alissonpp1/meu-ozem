"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { 
  Syringe, 
  Calendar, 
  TrendingUp, 
  Bell, 
  Heart, 
  Shield, 
  CheckCircle2, 
  Star,
  ArrowRight,
  Users,
  Clock,
  Target
} from "lucide-react"

export default function LandingPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")

  const handleStartQuiz = () => {
    router.push("/quiz")
  }

  const features = [
    {
      icon: Calendar,
      title: "Lembretes Inteligentes",
      description: "Nunca mais esqueça suas aplicações com notificações personalizadas"
    },
    {
      icon: TrendingUp,
      title: "Acompanhamento Completo",
      description: "Monitore peso, alimentação e progresso em tempo real"
    },
    {
      icon: Heart,
      title: "Diário de Bem-estar",
      description: "Registre sintomas, efeitos e como você se sente a cada dia"
    },
    {
      icon: Target,
      title: "Metas Personalizadas",
      description: "Defina e acompanhe suas metas de proteínas, fibras e hidratação"
    },
    {
      icon: Shield,
      title: "Dados Seguros",
      description: "Suas informações protegidas com criptografia de ponta"
    },
    {
      icon: Bell,
      title: "Notificações Push",
      description: "Receba lembretes no momento certo, onde você estiver"
    }
  ]

  const medications = [
    "Ozempic®",
    "Wegovy®",
    "Mounjaro®",
    "Zepbound®",
    "Saxenda®",
    "Victoza®"
  ]

  const testimonials = [
    {
      name: "Maria Silva",
      rating: 5,
      text: "O OzemPro mudou completamente minha rotina! Agora consigo acompanhar tudo em um só lugar.",
      avatar: "MS"
    },
    {
      name: "João Santos",
      rating: 5,
      text: "Perdi 15kg em 3 meses e o app me ajudou a manter o foco todos os dias. Recomendo!",
      avatar: "JS"
    },
    {
      name: "Ana Costa",
      rating: 5,
      text: "Finalmente um app completo para quem usa Ozempic. Vale cada centavo!",
      avatar: "AC"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header/Navbar */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                <Syringe className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                OzemPro
              </span>
            </div>
            <button
              onClick={() => router.push("/auth")}
              className="px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 hover:scale-105 text-sm sm:text-base"
            >
              Entrar
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-6">
              <Star className="w-4 h-4" />
              Mais de 10.000 usuários ativos
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Seu companheiro completo para o tratamento com{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                GLP-1
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
              Criado para facilitar sua rotina, o OzemPro reúne em um só aplicativo as principais 
              ferramentas para quem está em tratamento: desde lembretes de aplicação até o 
              acompanhamento de peso, alimentação e bem-estar.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={handleStartQuiz}
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-bold text-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 hover:scale-105 shadow-xl flex items-center justify-center gap-2"
              >
                Começar Agora
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
                className="px-8 py-4 bg-white text-gray-700 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all duration-300 border-2 border-gray-200"
              >
                Saiba Mais
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {medications.map((med) => (
                <span
                  key={med}
                  className="px-3 py-1 bg-white rounded-full text-sm font-semibold text-gray-700 border border-gray-200"
                >
                  {med}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl p-8 shadow-2xl">
              <div className="bg-white rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl">
                  <Calendar className="w-8 h-8 text-blue-600" />
                  <div>
                    <p className="font-semibold text-gray-900">Próxima Aplicação</p>
                    <p className="text-sm text-gray-600">Em 3 dias</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-4 bg-green-50 rounded-xl">
                  <TrendingUp className="w-8 h-8 text-green-600" />
                  <div>
                    <p className="font-semibold text-gray-900">Progresso</p>
                    <p className="text-sm text-gray-600">-8kg em 2 meses</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-xl">
                  <Heart className="w-8 h-8 text-purple-600" />
                  <div>
                    <p className="font-semibold text-gray-900">Bem-estar</p>
                    <p className="text-sm text-gray-600">Excelente hoje!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Tudo que você precisa em um só lugar
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Recursos desenvolvidos especialmente para quem usa medicamentos GLP-1
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 sm:p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl w-fit mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-8 sm:gap-12 text-center text-white">
            <div>
              <Users className="w-12 h-12 mx-auto mb-4 opacity-90" />
              <p className="text-4xl sm:text-5xl font-bold mb-2">10.000+</p>
              <p className="text-lg sm:text-xl opacity-90">Usuários Ativos</p>
            </div>
            <div>
              <Clock className="w-12 h-12 mx-auto mb-4 opacity-90" />
              <p className="text-4xl sm:text-5xl font-bold mb-2">50.000+</p>
              <p className="text-lg sm:text-xl opacity-90">Aplicações Registradas</p>
            </div>
            <div>
              <Star className="w-12 h-12 mx-auto mb-4 opacity-90" />
              <p className="text-4xl sm:text-5xl font-bold mb-2">4.9/5</p>
              <p className="text-lg sm:text-xl opacity-90">Avaliação Média</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              O que nossos usuários dizem
            </h2>
            <p className="text-lg sm:text-xl text-gray-600">
              Histórias reais de pessoas que transformaram sua jornada
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-6 sm:p-8 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl border border-blue-100"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">Usuário OzemPro</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Pronto para transformar sua jornada?
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 mb-8">
            Comece agora com nosso quiz rápido e descubra como o OzemPro pode te ajudar
          </p>
          <button
            onClick={handleStartQuiz}
            className="px-8 sm:px-12 py-4 sm:py-5 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-bold text-lg sm:text-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 hover:scale-105 shadow-2xl inline-flex items-center gap-3"
          >
            Fazer Quiz Gratuito
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                <Syringe className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">OzemPro</span>
            </div>
            <p className="text-gray-400 text-sm text-center sm:text-left">
              © 2024 OzemPro. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
