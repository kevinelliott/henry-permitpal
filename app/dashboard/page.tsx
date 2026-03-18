"use client"
import Link from "next/link"
import { useEffect, useState } from "react"
import { getSupabase } from "@/lib/supabase"
import {
  Permit,
  PermitStatus,
  PERMIT_STATUS_LABELS,
  PERMIT_STATUS_COLORS,
  PERMIT_TYPE_LABELS,
} from "@/lib/types"

export default function DashboardPage() {
  const [permits, setPermits] = useState<Permit[]>([])
  const [loading, setLoading] = useState(true)
  const [userId, setUserId] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      const supabase = getSupabase()
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) {
        window.location.href = "/login"
        return
      }
      setUserId(user.id)
      const { data } = await supabase
        .from("permits")
        .select("*")
        .eq("contractor_id", user.id)
        .order("updated_at", { ascending: false })
      setPermits(data || [])
      setLoading(false)
    }
    load()
  }, [])

  const stats = {
    total: permits.length,
    active: permits.filter((p) =>
      ["submitted", "under_review", "approved", "in_progress", "inspection_pending", "failed_inspection", "final_inspection"].includes(p.status)
    ).length,
    inspectionSoon: permits.filter((p) =>
      ["inspection_pending", "final_inspection"].includes(p.status)
    ).length,
    complete: permits.filter((p) => p.status === "complete").length,
  }

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-48"></div>
          <div className="grid grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 bg-gray-200 rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Permits</h1>
          <p className="text-gray-500 text-sm mt-1">Track all your active permit applications</p>
        </div>
        <Link
          href="/dashboard/permits/new"
          className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-medium text-sm hover:bg-blue-700 transition-colors"
        >
          + New Permit
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
          <div className="text-gray-500 text-sm mt-1">Total Permits</div>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="text-2xl font-bold text-blue-600">{stats.active}</div>
          <div className="text-gray-500 text-sm mt-1">Active</div>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="text-2xl font-bold text-orange-500">{stats.inspectionSoon}</div>
          <div className="text-gray-500 text-sm mt-1">Inspection Pending</div>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="text-2xl font-bold text-emerald-600">{stats.complete}</div>
          <div className="text-gray-500 text-sm mt-1">Complete</div>
        </div>
      </div>

      {/* Permit list */}
      {permits.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
          <div className="text-5xl mb-4">🏗️</div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">No permits yet</h2>
          <p className="text-gray-500 mb-6">Create your first permit and share a tracking link with your homeowner.</p>
          <Link
            href="/dashboard/permits/new"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors"
          >
            Create First Permit
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-6 py-4">Property</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-4">Type</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-4">Homeowner</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-4">Status</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-4">Est. Complete</th>
                <th className="px-4 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {permits.map((permit) => (
                <tr key={permit.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900 text-sm">{permit.address}</div>
                    {permit.permit_number && (
                      <div className="text-gray-400 text-xs mt-0.5">#{permit.permit_number}</div>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    <div className="text-gray-600 text-sm">{PERMIT_TYPE_LABELS[permit.permit_type]}</div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="text-gray-600 text-sm">{permit.homeowner_name}</div>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        PERMIT_STATUS_COLORS[permit.status as PermitStatus]
                      }`}
                    >
                      {PERMIT_STATUS_LABELS[permit.status as PermitStatus]}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="text-gray-500 text-sm">
                      {permit.estimated_completion
                        ? new Date(permit.estimated_completion).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })
                        : "—"}
                    </div>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <Link
                      href={`/dashboard/permits/${permit.id}`}
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      Manage →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
