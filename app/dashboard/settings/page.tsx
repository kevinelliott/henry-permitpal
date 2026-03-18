"use client"
import { useEffect, useState } from "react"
import { getSupabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"

export default function SettingsPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const supabase = getSupabase()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push("/login"); return }
      setEmail(user.email || "")
      setLoading(false)
    }
    load()
  }, [router])

  async function signOut() {
    const supabase = getSupabase()
    await supabase.auth.signOut()
    router.push("/login")
  }

  if (loading) return <div className="p-8"><div className="animate-pulse h-8 bg-gray-200 rounded w-32"></div></div>

  return (
    <div className="p-8 max-w-lg">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Settings</h1>
      <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-4">
        <h2 className="font-semibold text-gray-900 mb-4">Account</h2>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            value={email}
            readOnly
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-gray-50 text-gray-500"
          />
        </div>
        <button
          onClick={signOut}
          className="text-red-600 hover:text-red-700 text-sm font-medium"
        >
          Sign out
        </button>
      </div>
    </div>
  )
}
