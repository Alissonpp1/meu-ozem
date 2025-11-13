"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { 
  Droplet, 
  Apple, 
  Wheat, 
  Syringe, 
  Plus, 
  Minus, 
  Calendar, 
  TrendingUp, 
  CheckCircle2,
  LogOut,
  User,
  Settings,
  Heart,
  Scale,
  BookOpen,
  BarChart3,
  Menu,
  X
} from "lucide-react"

interface DailyData {
  date: string
  protein: number
  fiber: number
  water: number
  weight?: number
  notes?: string
  mood?: string
}

interface InjectionDate {
  date: string
  dose: string
  location?: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<"tracker" | "diary" | "progress">("tracker")
  const [menuOpen, setMenuOpen] = useState(false)
  
  // Tracker states
  const [protein, setProtein] = useState(0)
  const [fiber, setFiber] = useState(0)
  const [water, setWater] = useState(0)
  const [injections, setInjections] = useState<InjectionDate[]>([])
  const [showInjectionModal, setShowInjectionModal] = useState(false)
  const [newDose, setNewDose] = useState("")
  const [newLocation, setNewLocation] = useState("")

  // Diary states
  const [currentWeight, setCurrentWeight] = useState("")
  const [dailyNotes, setDailyNotes] = useState("")
  const [mood, setMood] = useState("")
  const [history, setHistory] = useState<DailyData[]>([])

  // User info
  const [user, setUser] = useState<{ name: string; email: string } | null>(null)

  const GOALS = {
    protein: 100,
    fiber: 30,
    water: 2000,
  }

  useEffect(() => {
    // Verificar se usuário está logado e pagou
    const userData = localStorage.getItem("user")
    const hasPaid = localStorage.getItem("hasPaid")
    
    if (!userData || hasPaid !== "true") {
      router.push("/auth")
      return
    }

    setUser(JSON.parse(userData))

    // Carregar dados
    const savedProtein = localStorage.getItem("protein")
    const savedFiber = localStorage.getItem("fiber")
    const savedWater = localStorage.getItem("water")
    const savedInjections = localStorage.getItem("injections")
    const savedHistory = localStorage.getItem("history")
    const savedDate = localStorage.getItem("lastDate")

    const today = new Date().toDateString()

    if (savedDate !== today) {
      localStorage.setItem("lastDate", today)
      setProtein(0)
      setFiber(0)
      setWater(0)
    } else {
      if (savedProtein) setProtein(Number(savedProtein))
      if (savedFiber) setFiber(Number(savedFiber))
      if (savedWater) setWater(Number(savedWater))
    }

    if (savedInjections) setInjections(JSON.parse(savedInjections))
    if (savedHistory) setHistory(JSON.parse(savedHistory))
  }, [router])

  useEffect(() => {
    localStorage.setItem("protein", protein.toString())
    localStorage.setItem("fiber", fiber.toString())
    localStorage.setItem("water", water.toString())
  }, [protein, fiber, water])

  useEffect(() => {
    localStorage.setItem("injections", JSON.stringify(injections))
  }, [injections])

  useEffect(() => {
    localStorage.setItem("history", JSON.stringify(history))
  }, [history])

  const addProtein = (amount: number) => {
    setProtein(prev => Math.max(0, Math.min(prev + amount, 300)))
  }

  const addFiber = (amount: number) => {
    setFiber(prev => Math.max(0, Math.min(prev + amount, 100)))
  }

  const addWater = (amount: number) => {
    setWater(prev => Math.max(0, Math.min(prev + amount, 5000)))
  }

  const addInjection = () => {
    if (!newDose.trim()) return
    
    const newInjection: InjectionDate = {
      date: new Date().toISOString(),
      dose: newDose,
      location: newLocation || undefined
    }
    
    setInjections(prev => [newInjection, ...prev].slice(0, 10))
    setNewDose("")
    setNewLocation("")
    setShowInjectionModal(false)
  }

  const saveDailyEntry = () => {
    const entry: DailyData = {
      date: new Date().toISOString(),
      protein,
      fiber,
      water,
      weight: currentWeight ? parseFloat(currentWeight) : undefined,
      notes: dailyNotes || undefined,
      mood: mood || undefined
    }

    setHistory(prev => [entry, ...prev].slice(0, 30))
    setCurrentWeight("")
    setDailyNotes("")
    setMood("")
    
    alert("Entrada salva com sucesso!")
  }

  const getNextInjectionDate = () => {
    if (injections.length === 0) return null
    const lastInjection = new Date(injections[0].date)
    const nextDate = new Date(lastInjection)
    nextDate.setDate(nextDate.getDate() + 7)
    return nextDate
  }

  const getDaysUntilNext = () => {
    const next = getNextInjectionDate()
    if (!next) return null
    const today = new Date()
    const diff = Math.ceil((next.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    return diff
  }

  const getProgress = (current: number, goal: number) => {
    return Math.min((current / goal) * 100, 100)
  }

  const handleLogout = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("hasPaid")
    router.push("/landing")
  }

  const daysUntilNext = getDaysUntilNext()

  const moods = [
    { emoji: "😊", label: "Ótimo" },
    { emoji: "🙂", label: "Bem" },
    { emoji: "😐", label: "Normal" },
    { emoji: "😔", label: "Cansado" },
    { emoji: "😰", label: "Mal" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                <Syringe className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  OzemPro
                </h1>
                <p className="text-xs sm:text-sm text-gray-600">
                  Olá, {user?.name?.split(" ")[0]}!
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleLogout}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                title="Sair"
              >
                <LogOut className="w-5 h-5 text-gray-600" />
              </button>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors lg:hidden"
              >
                {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className={`${menuOpen ? "flex" : "hidden"} lg:flex flex-col lg:flex-row gap-2 mt-4`}>
            <button
              onClick={() => {
                setActiveTab("tracker")
                setMenuOpen(false)
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all ${
                activeTab === "tracker"
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              <TrendingUp className="w-5 h-5" />
              Acompanhamento
            </button>
            <button
              onClick={() => {
                setActiveTab("diary")
                setMenuOpen(false)
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all ${
                activeTab === "diary"
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              <BookOpen className="w-5 h-5" />
              Diário Digital
            </button>
            <button
              onClick={() => {
                setActiveTab("progress")
                setMenuOpen(false)
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all ${
                activeTab === "progress"
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              Progresso
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
        {/* Tracker Tab */}
        {activeTab === "tracker" && (
          <>
            {/* Próxima Injeção */}
            <div className="mb-6 sm:mb-8">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl p-6 sm:p-8 text-white shadow-2xl">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-5 h-5" />
                      <h2 className="text-lg sm:text-xl font-semibold">Próxima Injeção</h2>
                    </div>
                    {daysUntilNext !== null ? (
                      <div>
                        <p className="text-3xl sm:text-4xl font-bold mb-1">
                          {daysUntilNext > 0 ? `${daysUntilNext} dias` : "Hoje!"}
                        </p>
                        <p className="text-blue-100 text-sm">
                          {getNextInjectionDate()?.toLocaleDateString("pt-BR", {
                            weekday: "long",
                            day: "numeric",
                            month: "long"
                          })}
                        </p>
                      </div>
                    ) : (
                      <p className="text-lg">Registre sua primeira injeção</p>
                    )}
                  </div>
                  <button
                    onClick={() => setShowInjectionModal(true)}
                    className="bg-white text-purple-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-300 hover:scale-105 shadow-lg w-full sm:w-auto"
                  >
                    <Plus className="w-5 h-5 inline mr-2" />
                    Registrar Injeção
                  </button>
                </div>
              </div>
            </div>

            {/* Cards de Tracking */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
              {/* Proteínas */}
              <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl">
                      <Apple className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">Proteínas</h3>
                      <p className="text-xs text-gray-500">Meta: {GOALS.protein}g</p>
                    </div>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl font-bold text-gray-800">{protein}</span>
                    <span className="text-lg text-gray-500">/ {GOALS.protein}g</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-orange-400 to-red-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${getProgress(protein, GOALS.protein)}%` }}
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => addProtein(-10)}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 p-3 rounded-xl transition-all duration-300"
                  >
                    <Minus className="w-5 h-5 mx-auto" />
                  </button>
                  <button
                    onClick={() => addProtein(10)}
                    className="flex-1 bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 text-white p-3 rounded-xl transition-all duration-300 font-semibold"
                  >
                    +10g
                  </button>
                  <button
                    onClick={() => addProtein(25)}
                    className="flex-1 bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 text-white p-3 rounded-xl transition-all duration-300 font-semibold"
                  >
                    +25g
                  </button>
                </div>
              </div>

              {/* Fibras */}
              <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl">
                      <Wheat className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">Fibras</h3>
                      <p className="text-xs text-gray-500">Meta: {GOALS.fiber}g</p>
                    </div>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl font-bold text-gray-800">{fiber}</span>
                    <span className="text-lg text-gray-500">/ {GOALS.fiber}g</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-green-400 to-emerald-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${getProgress(fiber, GOALS.fiber)}%` }}
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => addFiber(-5)}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 p-3 rounded-xl transition-all duration-300"
                  >
                    <Minus className="w-5 h-5 mx-auto" />
                  </button>
                  <button
                    onClick={() => addFiber(5)}
                    className="flex-1 bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-white p-3 rounded-xl transition-all duration-300 font-semibold"
                  >
                    +5g
                  </button>
                  <button
                    onClick={() => addFiber(10)}
                    className="flex-1 bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-white p-3 rounded-xl transition-all duration-300 font-semibold"
                  >
                    +10g
                  </button>
                </div>
              </div>

              {/* Água */}
              <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl">
                      <Droplet className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">Água</h3>
                      <p className="text-xs text-gray-500">Meta: {GOALS.water}ml</p>
                    </div>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl font-bold text-gray-800">{water}</span>
                    <span className="text-lg text-gray-500">/ {GOALS.water}ml</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${getProgress(water, GOALS.water)}%` }}
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => addWater(-250)}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 p-3 rounded-xl transition-all duration-300"
                  >
                    <Minus className="w-5 h-5 mx-auto" />
                  </button>
                  <button
                    onClick={() => addWater(250)}
                    className="flex-1 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-white p-3 rounded-xl transition-all duration-300 font-semibold"
                  >
                    +250ml
                  </button>
                  <button
                    onClick={() => addWater(500)}
                    className="flex-1 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-white p-3 rounded-xl transition-all duration-300 font-semibold"
                  >
                    +500ml
                  </button>
                </div>
              </div>
            </div>

            {/* Histórico de Injeções */}
            {injections.length > 0 && (
              <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                  <h2 className="text-xl font-bold text-gray-800">Histórico de Injeções</h2>
                </div>
                
                <div className="space-y-3">
                  {injections.map((injection, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-blue-100"
                    >
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                        <div>
                          <p className="font-semibold text-gray-800">
                            {new Date(injection.date).toLocaleDateString("pt-BR", {
                              day: "numeric",
                              month: "long",
                              year: "numeric"
                            })}
                          </p>
                          <p className="text-sm text-gray-600">
                            {new Date(injection.date).toLocaleTimeString("pt-BR", {
                              hour: "2-digit",
                              minute: "2-digit"
                            })}
                            {injection.location && ` • ${injection.location}`}
                          </p>
                        </div>
                      </div>
                      <span className="px-4 py-2 bg-white rounded-xl font-semibold text-purple-600">
                        {injection.dose}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* Diary Tab */}
        {activeTab === "diary" && (
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <BookOpen className="w-7 h-7 text-purple-600" />
                Diário de Hoje
              </h2>

              <div className="space-y-6">
                {/* Peso */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Scale className="w-4 h-4" />
                    Peso Atual (kg)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={currentWeight}
                    onChange={(e) => setCurrentWeight(e.target.value)}
                    placeholder="Ex: 75.5"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-all duration-300"
                  />
                </div>

                {/* Humor */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <Heart className="w-4 h-4" />
                    Como você está se sentindo?
                  </label>
                  <div className="flex gap-3 flex-wrap">
                    {moods.map((m) => (
                      <button
                        key={m.label}
                        onClick={() => setMood(m.label)}
                        className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-300 ${
                          mood === m.label
                            ? "border-purple-500 bg-purple-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <span className="text-3xl">{m.emoji}</span>
                        <span className="text-xs font-semibold text-gray-700">{m.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notas */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Notas do Dia
                  </label>
                  <textarea
                    value={dailyNotes}
                    onChange={(e) => setDailyNotes(e.target.value)}
                    placeholder="Como foi seu dia? Algum sintoma? Efeitos colaterais?"
                    rows={5}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-all duration-300 resize-none"
                  />
                </div>

                <button
                  onClick={saveDailyEntry}
                  className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-bold text-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 hover:scale-105 shadow-xl"
                >
                  Salvar Entrada
                </button>
              </div>
            </div>

            {/* Histórico do Diário */}
            {history.length > 0 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Entradas Anteriores</h3>
                <div className="space-y-4">
                  {history.slice(0, 10).map((entry, index) => (
                    <div
                      key={index}
                      className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-blue-100"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <p className="font-semibold text-gray-900">
                          {new Date(entry.date).toLocaleDateString("pt-BR", {
                            day: "numeric",
                            month: "long",
                            year: "numeric"
                          })}
                        </p>
                        {entry.mood && (
                          <span className="text-sm px-3 py-1 bg-white rounded-full font-semibold text-gray-700">
                            {entry.mood}
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm text-gray-600 mb-2">
                        <span>🥩 {entry.protein}g</span>
                        <span>🌾 {entry.fiber}g</span>
                        <span>💧 {entry.water}ml</span>
                        {entry.weight && <span>⚖️ {entry.weight}kg</span>}
                      </div>
                      {entry.notes && (
                        <p className="text-sm text-gray-700 mt-2 italic">"{entry.notes}"</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Progress Tab */}
        {activeTab === "progress" && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <BarChart3 className="w-7 h-7 text-purple-600" />
                Seu Progresso
              </h2>

              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                <div className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl">
                  <p className="text-sm font-semibold text-gray-600 mb-2">Total de Injeções</p>
                  <p className="text-4xl font-bold text-gray-900">{injections.length}</p>
                </div>
                <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl">
                  <p className="text-sm font-semibold text-gray-600 mb-2">Dias de Registro</p>
                  <p className="text-4xl font-bold text-gray-900">{history.length}</p>
                </div>
              </div>

              {history.length > 0 && (
                <>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Evolução de Peso</h3>
                  <div className="space-y-3">
                    {history
                      .filter(entry => entry.weight)
                      .slice(0, 5)
                      .map((entry, index) => (
                        <div
                          key={index}
                          className="flex justify-between items-center p-4 bg-gray-50 rounded-xl"
                        >
                          <span className="text-gray-700">
                            {new Date(entry.date).toLocaleDateString("pt-BR")}
                          </span>
                          <span className="font-bold text-gray-900">{entry.weight}kg</span>
                        </div>
                      ))}
                  </div>
                </>
              )}

              {history.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500">
                    Comece a registrar seus dados no Diário Digital para ver seu progresso aqui!
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Modal de Injeção */}
      {showInjectionModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl">
            <h3 className="text-2xl font-bold mb-6 text-gray-800">Registrar Injeção</h3>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Dosagem
                </label>
                <input
                  type="text"
                  value={newDose}
                  onChange={(e) => setNewDose(e.target.value)}
                  placeholder="Ex: 0.25mg, 0.5mg, 1mg"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Local da Aplicação (opcional)
                </label>
                <input
                  type="text"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  placeholder="Ex: Abdômen, Coxa, Braço"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-all duration-300"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowInjectionModal(false)}
                className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl font-semibold transition-all duration-300"
              >
                Cancelar
              </button>
              <button
                onClick={addInjection}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl font-semibold transition-all duration-300 hover:scale-105"
              >
                Registrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
