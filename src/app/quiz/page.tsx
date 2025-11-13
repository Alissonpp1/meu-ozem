"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react"

interface Question {
  id: number
  question: string
  options: string[]
}

export default function QuizPage() {
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [showResults, setShowResults] = useState(false)

  const questions: Question[] = [
    {
      id: 1,
      question: "Qual medicamento você está usando?",
      options: ["Ozempic®", "Wegovy®", "Mounjaro®", "Zepbound®", "Outro"]
    },
    {
      id: 2,
      question: "Há quanto tempo você está em tratamento?",
      options: ["Menos de 1 mês", "1-3 meses", "3-6 meses", "Mais de 6 meses"]
    },
    {
      id: 3,
      question: "Qual é seu principal objetivo?",
      options: ["Perder peso", "Controlar diabetes", "Melhorar saúde geral", "Todos os anteriores"]
    },
    {
      id: 4,
      question: "Você tem dificuldade em lembrar das aplicações?",
      options: ["Sim, sempre esqueço", "Às vezes", "Raramente", "Nunca"]
    },
    {
      id: 5,
      question: "Você acompanha sua alimentação atualmente?",
      options: ["Sim, rigorosamente", "Às vezes", "Raramente", "Não acompanho"]
    }
  ]

  const handleAnswer = (answer: string) => {
    setAnswers({ ...answers, [currentQuestion]: answer })
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResults(true)
    }
  }

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    } else {
      router.push("/landing")
    }
  }

  const handleFinish = () => {
    router.push("/auth?mode=signup")
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-8 sm:p-12">
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12 text-white" />
            </div>
            
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Perfeito! O OzemPro é ideal para você
            </h1>
            
            <p className="text-lg text-gray-600 mb-8">
              Com base nas suas respostas, identificamos que o OzemPro pode te ajudar a:
            </p>

            <div className="space-y-4 mb-8 text-left">
              <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl">
                <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900">Nunca mais esquecer aplicações</p>
                  <p className="text-sm text-gray-600">Lembretes inteligentes no momento certo</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-4 bg-purple-50 rounded-xl">
                <CheckCircle2 className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900">Acompanhar seu progresso</p>
                  <p className="text-sm text-gray-600">Peso, alimentação e bem-estar em um só lugar</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-4 bg-green-50 rounded-xl">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900">Alcançar seus objetivos</p>
                  <p className="text-sm text-gray-600">Ferramentas completas para seu sucesso</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 mb-8 text-white">
              <p className="text-sm font-semibold mb-2">OFERTA ESPECIAL</p>
              <p className="text-4xl font-bold mb-2">R$ 97,00</p>
              <p className="text-sm opacity-90">Acesso vitalício • Pagamento único</p>
            </div>

            <button
              onClick={handleFinish}
              className="w-full px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-bold text-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 hover:scale-105 shadow-xl flex items-center justify-center gap-2"
            >
              Criar Minha Conta
              <ArrowRight className="w-5 h-5" />
            </button>

            <p className="text-sm text-gray-500 mt-4">
              Garantia de 7 dias • Cancele quando quiser
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-gray-600">
              Pergunta {currentQuestion + 1} de {questions.length}
            </span>
            <span className="text-sm font-semibold text-gray-600">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-full rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
            {questions[currentQuestion].question}
          </h2>

          <div className="space-y-4">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                className="w-full p-4 sm:p-6 text-left bg-gradient-to-r from-gray-50 to-white hover:from-blue-50 hover:to-purple-50 border-2 border-gray-200 hover:border-purple-300 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                <span className="text-lg font-semibold text-gray-800">
                  {option}
                </span>
              </button>
            ))}
          </div>

          <button
            onClick={handleBack}
            className="mt-8 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar
          </button>
        </div>
      </div>
    </div>
  )
}
