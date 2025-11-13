"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function HomePage() {
  const router = useRouter()

  useEffect(() => {
    // Verificar se usuário já está logado e pagou
    const user = localStorage.getItem("user")
    const hasPaid = localStorage.getItem("hasPaid")

    if (user && hasPaid === "true") {
      // Redirecionar para dashboard se já pagou
      router.push("/dashboard")
    } else {
      // Redirecionar para landing page
      router.push("/landing")
    }
  }, [router])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-600 font-semibold">Carregando...</p>
      </div>
    </div>
  )
}
