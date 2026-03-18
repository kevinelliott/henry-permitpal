"use client"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import {
  Permit,
  Inspection,
  PermitStatus,
  InspectionType,
  PERMIT_STATUS_LABELS,
  PERMIT_STATUS_COLORS,
  PERMIT_TYPE_LABELS,
  INSPECTION_TYPE_LABELS,
  STATUS_STAGES,
} from "@/lib/types"

export default function PermitDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [permit, setPermit] = useState<Permit | null>(null)
  const [inspections, setInspections] = useState<Inspection[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [copied, setCopied] = useState(false)
  const [addingInspection, setAddingInspection] = useState(false)
  const [saveMsg, setSaveMsg] = useState("")

  const [newInspection, setNewInspection] = useState({
    inspection_type: "final" as InspectionType,
    scheduled_date: "",
    inspector_name: "",
  })

  useEffect(() => {
    async function load() {
      const [permitRes, inspRes] = await Promise.all([
        fetch(`/api/v1/permits/${id}`),
        fetch(`/api/v1/permits/${id}/inspections`),
      ])
      if (permitRes.ok) setPermit(await permitRes.json())
      if (inspRes.ok) setInspections((await inspRes.json()).inspections)
      setLoading(false)
    }
    load()
  }, [id])

  async function savePermit() {
    if (!permit) return
    setSaving(true)
    const res = await fetch(`/api/v1/permits/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status: permit.status,
        next_step: permit.next_step,
        permit_number: permit.permit_number,
        estimated_completion: permit.estimated_completion,
        contractor_notes: permit.contractor_notes,
        contractor_name: permit.contractor_name,
        contractor_company: permit.contractor_company,
        contractor_phone: permit.contractor_phone,
      }),
    })
    setSaving(false)
    if (res.ok) {
      setSaveMsg("Saved!")
      setTimeout(() => setSaveMsg(""), 2000)
    }
  }

  async function addInspection(e: React.FormEvent) {
    e.preventDefault()
    const res = await fetch(`/api/v1/permits/${id}/inspections`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newInspection),
    })
    if (res.ok) {
      const { inspection } = await res.json()
      setInspections((prev) => [...prev, inspection])
      setAddingInspection(false)
      setNewInspection({ inspection_type: "final", scheduled_date: "", inspector_name: "" })
    }
  }

  async function updateInspectionStatus(inspId: string, status: string) {
    const res = await fetch(`/api/v1/permits/${id}/inspections`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ inspection_id: inspId, status }),
    })
    if (res.ok) {
      setInspections((prev) =>
        prev.map((insp) => (insp.id === inspId ? { ...insp, status: status as Inspection["status"] } : insp))
      )
    }
  }

  function copyLink() {
    if (!permit) return
    const url = `${window.location.origin}/permit/${permit.token}`
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-64"></div>
          <div className="h-48 bg-gray-200 rounded-xl"></div>
        </div>
      </div>
    )
  }

  if (!permit) {
    return (
      <div className="p-8 text-center">
        <p className="text-gray-500">Permit not found.</p>
        <Link href="/dashboard" className="text-blue-600 mt-2 inline-block">← Back to Permits</Link>
      </div>
    )
  }

  const appUrl = typeof window !== "undefined" ? window.location.origin : ""
  const trackingUrl = `${appUrl}/permit/${permit.token}`
  const stageIndex = STATUS_STAGES.indexOf(permit.status as PermitStatus)

  return (
    <div className="p-8 max-w-3xl">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <Link href="/dashboard" className="text-blue-600 hover:text-blue-700 text-sm mb-2 inline-block">
            ← All Permits
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">{permit.address}</h1>
          <div className="flex items-center gap-3 mt-2">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${PERMIT_STATUS_COLORS[permit.status as PermitStatus]}`}>
              {PERMIT_STATUS_LABELS[permit.status as PermitStatus]}
            </span>
            <span className="text-gray-400 text-sm">{PERMIT_TYPE_LABELS[permit.permit_type]}</span>
            <span className="text-gray-300">·</span>
            <span className="text-gray-400 text-sm">{permit.homeowner_name}</span>
          </div>
        </div>
        <button
          onClick={copyLink}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
            copied
              ? "bg-green-100 text-green-700"
              : "bg-blue-50 text-blue-700 hover:bg-blue-100"
          }`}
        >
          {copied ? "✓ Copied!" : "📋 Copy Homeowner Link"}
        </button>
      </div>

      {/* Tracking link callout */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 mb-6 flex items-center justify-between">
        <div>
          <div className="text-blue-800 text-xs font-semibold uppercase tracking-wide mb-0.5">Homeowner Tracking Link</div>
          <div className="text-blue-600 text-sm font-mono truncate max-w-md">{trackingUrl}</div>
        </div>
        <a
          href={trackingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-700 text-sm font-medium flex-shrink-0"
        >
          Preview →
        </a>
      </div>

      {/* Status + Next Step */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-4">
        <h2 className="font-semibold text-gray-900 mb-4">Status &amp; Next Step</h2>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              value={permit.status}
              onChange={(e) => setPermit({ ...permit, status: e.target.value as PermitStatus })}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {Object.entries(PERMIT_STATUS_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Permit Number</label>
            <input
              type="text"
              value={permit.permit_number || ""}
              onChange={(e) => setPermit({ ...permit, permit_number: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. 2024-BLD-1234"
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            What happens next? <span className="text-gray-400 font-normal">(shown to homeowner)</span>
          </label>
          <input
            type="text"
            value={permit.next_step || ""}
            onChange={(e) => setPermit({ ...permit, next_step: e.target.value })}
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g. Framing inspection scheduled for March 24th"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Completion</label>
            <input
              type="date"
              value={permit.estimated_completion || ""}
              onChange={(e) => setPermit({ ...permit, estimated_completion: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Internal notes <span className="text-gray-400 font-normal">(not shown to homeowner)</span>
          </label>
          <textarea
            value={permit.contractor_notes || ""}
            onChange={(e) => setPermit({ ...permit, contractor_notes: e.target.value })}
            rows={2}
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            placeholder="Internal notes for your team..."
          />
        </div>

        <div className="flex items-center gap-3 mt-4">
          <button
            onClick={savePermit}
            disabled={saving}
            className="bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
          {saveMsg && <span className="text-green-600 text-sm font-medium">{saveMsg}</span>}
        </div>
      </div>

      {/* Inspections */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-900">Inspections</h2>
          <button
            onClick={() => setAddingInspection(true)}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            + Schedule Inspection
          </button>
        </div>

        {addingInspection && (
          <form onSubmit={addInspection} className="bg-gray-50 rounded-xl p-4 mb-4 space-y-3">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Type</label>
                <select
                  value={newInspection.inspection_type}
                  onChange={(e) => setNewInspection({ ...newInspection, inspection_type: e.target.value as InspectionType })}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {Object.entries(INSPECTION_TYPE_LABELS).map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Scheduled Date</label>
                <input
                  type="date"
                  value={newInspection.scheduled_date}
                  onChange={(e) => setNewInspection({ ...newInspection, scheduled_date: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Inspector Name</label>
                <input
                  type="text"
                  value={newInspection.inspector_name}
                  onChange={(e) => setNewInspection({ ...newInspection, inspector_name: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Optional"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button type="submit" className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-blue-700">
                Add
              </button>
              <button
                type="button"
                onClick={() => setAddingInspection(false)}
                className="text-gray-500 text-sm px-4 py-1.5 rounded-lg hover:bg-gray-100"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {inspections.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-6">No inspections scheduled yet</p>
        ) : (
          <div className="space-y-2">
            {inspections.map((insp) => (
              <div key={insp.id} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2 h-2 rounded-full flex-shrink-0 ${
                      insp.status === "passed"
                        ? "bg-green-500"
                        : insp.status === "failed"
                        ? "bg-red-500"
                        : insp.status === "cancelled"
                        ? "bg-gray-300"
                        : "bg-blue-400"
                    }`}
                  />
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      {INSPECTION_TYPE_LABELS[insp.inspection_type as InspectionType]}
                    </div>
                    {insp.scheduled_date && (
                      <div className="text-xs text-gray-400">
                        {new Date(insp.scheduled_date + "T12:00:00").toLocaleDateString("en-US", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })}
                        {insp.inspector_name && ` · ${insp.inspector_name}`}
                      </div>
                    )}
                  </div>
                </div>
                <select
                  value={insp.status}
                  onChange={(e) => updateInspectionStatus(insp.id, e.target.value)}
                  className={`border rounded-lg px-2 py-1 text-xs font-medium focus:outline-none cursor-pointer ${
                    insp.status === "passed"
                      ? "border-green-200 bg-green-50 text-green-700"
                      : insp.status === "failed"
                      ? "border-red-200 bg-red-50 text-red-700"
                      : insp.status === "cancelled"
                      ? "border-gray-200 bg-gray-50 text-gray-500"
                      : "border-blue-200 bg-blue-50 text-blue-700"
                  }`}
                >
                  <option value="scheduled">Scheduled</option>
                  <option value="passed">Passed</option>
                  <option value="failed">Failed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Contractor info */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Your Contact Info <span className="text-gray-400 text-sm font-normal">(shown to homeowner)</span></h2>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              value={permit.contractor_name || ""}
              onChange={(e) => setPermit({ ...permit, contractor_name: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Mike Johnson"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
            <input
              type="text"
              value={permit.contractor_company || ""}
              onChange={(e) => setPermit({ ...permit, contractor_company: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Johnson Construction"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
            <input
              type="tel"
              value={permit.contractor_phone || ""}
              onChange={(e) => setPermit({ ...permit, contractor_phone: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="(555) 000-0000"
            />
          </div>
        </div>
        <div className="mt-4">
          <button
            onClick={savePermit}
            disabled={saving}
            className="bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
          {saveMsg && <span className="text-green-600 text-sm font-medium ml-3">{saveMsg}</span>}
        </div>
      </div>
    </div>
  )
}
