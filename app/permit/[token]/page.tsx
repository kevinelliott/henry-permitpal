import { createServiceClient } from "@/lib/supabase"
import {
  PermitStatus,
  InspectionType,
  PERMIT_STATUS_LABELS,
  PERMIT_TYPE_LABELS,
  INSPECTION_TYPE_LABELS,
  STATUS_STAGES,
} from "@/lib/types"

interface Props {
  params: { token: string }
}

// Demo data for /permit/demo
const DEMO_PERMIT = {
  id: "demo",
  homeowner_name: "Sarah & Tom Hendricks",
  address: "742 Evergreen Terrace, Springfield, IL 62704",
  permit_type: "addition",
  description: "400 sq ft master bedroom addition with attached bathroom",
  status: "in_progress" as PermitStatus,
  permit_number: "2024-BLD-0847",
  municipality: "City of Springfield",
  estimated_start: "2024-03-01",
  estimated_completion: "2024-06-15",
  next_step: "Framing inspection scheduled for March 26th — please ensure crew is on-site by 9am.",
  contractor_name: "Mike Johnson",
  contractor_company: "Johnson Construction LLC",
  contractor_phone: "(217) 555-0192",
  token: "demo",
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
}
const DEMO_INSPECTIONS = [
  { id: "1", permit_id: "demo", inspection_type: "foundation", scheduled_date: "2024-03-08", status: "passed", inspector_name: "R. Torres", result_notes: null, created_at: new Date().toISOString() },
  { id: "2", permit_id: "demo", inspection_type: "framing", scheduled_date: "2024-03-26", status: "scheduled", inspector_name: null, result_notes: null, created_at: new Date().toISOString() },
  { id: "3", permit_id: "demo", inspection_type: "electrical_rough", scheduled_date: "2024-04-10", status: "scheduled", inspector_name: null, result_notes: null, created_at: new Date().toISOString() },
]

async function getPermitData(token: string) {
  if (token === "demo") return { permit: DEMO_PERMIT, inspections: DEMO_INSPECTIONS }

  const supabase = createServiceClient()
  const { data: permit } = await supabase
    .from("permits")
    .select("*")
    .eq("token", token)
    .single()

  if (!permit) return null

  const { data: inspections } = await supabase
    .from("inspections")
    .select("*")
    .eq("permit_id", permit.id)
    .order("scheduled_date", { ascending: true })

  return { permit, inspections: inspections || [] }
}

function StatusBadge({ status }: { status: PermitStatus }) {
  const colors: Record<PermitStatus, string> = {
    draft: "bg-gray-100 text-gray-600",
    submitted: "bg-blue-100 text-blue-700",
    under_review: "bg-yellow-100 text-yellow-700",
    approved: "bg-green-100 text-green-700",
    in_progress: "bg-indigo-100 text-indigo-700",
    inspection_pending: "bg-orange-100 text-orange-700",
    failed_inspection: "bg-red-100 text-red-700",
    final_inspection: "bg-purple-100 text-purple-700",
    complete: "bg-emerald-100 text-emerald-700",
  }
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${colors[status]}`}>
      {PERMIT_STATUS_LABELS[status]}
    </span>
  )
}

export default async function HomeownerTrackingPage({ params }: Props) {
  const data = await getPermitData(params.token)

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="text-center">
          <div className="text-5xl mb-4">🔍</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Permit not found</h1>
          <p className="text-gray-500">This tracking link may be invalid or expired.</p>
        </div>
      </div>
    )
  }

  const { permit, inspections } = data

  // Calculate stage progress
  const currentStageIndex = STATUS_STAGES.indexOf(permit.status as PermitStatus)
  const isDraft = permit.status === "draft"
  const isComplete = permit.status === "complete"
  const isFailed = permit.status === "failed_inspection"

  const upcomingInspections = inspections.filter(
    (i) => i.status === "scheduled" && i.scheduled_date
  )
  const pastInspections = inspections.filter(
    (i) => i.status === "passed" || i.status === "failed" || i.status === "cancelled"
  )

  const stageLabels: Record<string, string> = {
    submitted: "Submitted",
    under_review: "Under Review",
    approved: "Approved",
    in_progress: "In Progress",
    inspection_pending: "Inspections",
    complete: "Complete",
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header bar */}
      <div className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="font-bold text-gray-900">PermitPal</span>
          </div>
          {permit.contractor_company && (
            <div className="text-gray-500 text-sm">{permit.contractor_company}</div>
          )}
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-10">
        {/* Main status card */}
        <div className="bg-white rounded-2xl border border-gray-100 p-8 mb-4 shadow-sm">
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-gray-500 text-sm mb-1">Building Permit</p>
              <h1 className="text-xl font-bold text-gray-900">{permit.address}</h1>
              {permit.permit_number && (
                <p className="text-gray-400 text-sm mt-0.5">Permit #{permit.permit_number}</p>
              )}
            </div>
            <StatusBadge status={permit.status as PermitStatus} />
          </div>

          {/* Progress bar */}
          {!isDraft && (
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                {STATUS_STAGES.map((stage, idx) => {
                  const isActive = stage === permit.status
                  const isPast = idx < currentStageIndex
                  const isCurrent = isActive

                  return (
                    <div key={stage} className="flex flex-col items-center flex-1">
                      {idx < STATUS_STAGES.length - 1 && (
                        <div className="relative w-full flex items-center">
                          <div
                            className={`w-5 h-5 rounded-full border-2 z-10 flex items-center justify-center flex-shrink-0 ${
                              isPast || isCurrent
                                ? "bg-blue-600 border-blue-600"
                                : "bg-white border-gray-300"
                            }`}
                          >
                            {isPast && (
                              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                              </svg>
                            )}
                          </div>
                          <div
                            className={`flex-1 h-0.5 ${
                              isPast ? "bg-blue-600" : "bg-gray-200"
                            }`}
                          />
                        </div>
                      )}
                      {idx === STATUS_STAGES.length - 1 && (
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                            isComplete
                              ? "bg-emerald-500 border-emerald-500"
                              : "bg-white border-gray-300"
                          }`}
                        >
                          {isComplete && (
                            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                            </svg>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
              <div className="flex justify-between mt-1.5">
                {STATUS_STAGES.map((stage, idx) => {
                  const isCurrent = stage === permit.status
                  const isPast = idx < currentStageIndex
                  return (
                    <div key={stage} className={`text-xs flex-1 text-center ${isCurrent ? "text-blue-600 font-semibold" : isPast ? "text-gray-400" : "text-gray-300"}`}>
                      {stageLabels[stage]}
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Next step */}
          {permit.next_step && (
            <div className={`rounded-xl p-4 ${isFailed ? "bg-red-50 border border-red-100" : "bg-blue-50 border border-blue-100"}`}>
              <div className={`text-xs font-semibold uppercase tracking-wide mb-1 ${isFailed ? "text-red-600" : "text-blue-600"}`}>
                What happens next
              </div>
              <p className={`text-sm font-medium ${isFailed ? "text-red-800" : "text-blue-900"}`}>{permit.next_step}</p>
            </div>
          )}
        </div>

        {/* Upcoming inspections */}
        {upcomingInspections.length > 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-4">
            <h2 className="font-semibold text-gray-900 mb-4">Upcoming Inspections</h2>
            <div className="space-y-3">
              {upcomingInspections.map((insp) => (
                <div key={insp.id} className="flex items-center gap-4 py-3 border-b border-gray-50 last:border-0">
                  <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-lg">🔍</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900 text-sm">
                      {INSPECTION_TYPE_LABELS[insp.inspection_type as InspectionType]}
                    </div>
                    <div className="text-gray-500 text-xs mt-0.5">
                      {insp.scheduled_date
                        ? new Date(insp.scheduled_date + "T12:00:00").toLocaleDateString("en-US", {
                            weekday: "long",
                            month: "long",
                            day: "numeric",
                          })
                        : "Date TBD"}
                      {insp.inspector_name && ` · Inspector: ${insp.inspector_name}`}
                    </div>
                  </div>
                  <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-medium">
                    Scheduled
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Project details */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-4">
          <h2 className="font-semibold text-gray-900 mb-4">Project Details</h2>
          <dl className="space-y-3">
            <div className="flex justify-between">
              <dt className="text-gray-500 text-sm">Project Type</dt>
              <dd className="text-gray-900 text-sm font-medium">{PERMIT_TYPE_LABELS[permit.permit_type as keyof typeof PERMIT_TYPE_LABELS]}</dd>
            </div>
            {permit.description && (
              <div className="flex justify-between gap-4">
                <dt className="text-gray-500 text-sm flex-shrink-0">Description</dt>
                <dd className="text-gray-900 text-sm font-medium text-right">{permit.description}</dd>
              </div>
            )}
            {permit.municipality && (
              <div className="flex justify-between">
                <dt className="text-gray-500 text-sm">Municipality</dt>
                <dd className="text-gray-900 text-sm font-medium">{permit.municipality}</dd>
              </div>
            )}
            {permit.estimated_completion && (
              <div className="flex justify-between">
                <dt className="text-gray-500 text-sm">Estimated Completion</dt>
                <dd className="text-gray-900 text-sm font-medium">
                  {new Date(permit.estimated_completion + "T12:00:00").toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </dd>
              </div>
            )}
          </dl>
        </div>

        {/* Inspection history */}
        {pastInspections.length > 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-4">
            <h2 className="font-semibold text-gray-900 mb-4">Inspection History</h2>
            <div className="space-y-2">
              {pastInspections.map((insp) => (
                <div key={insp.id} className="flex items-center gap-3 py-2">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs ${
                      insp.status === "passed"
                        ? "bg-green-100 text-green-700"
                        : insp.status === "failed"
                        ? "bg-red-100 text-red-700"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {insp.status === "passed" ? "✓" : insp.status === "failed" ? "✗" : "–"}
                  </div>
                  <div className="flex-1">
                    <span className="text-sm text-gray-700">
                      {INSPECTION_TYPE_LABELS[insp.inspection_type as InspectionType]}
                    </span>
                    {insp.scheduled_date && (
                      <span className="text-gray-400 text-xs ml-2">
                        {new Date(insp.scheduled_date + "T12:00:00").toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    )}
                  </div>
                  <span
                    className={`text-xs font-medium capitalize ${
                      insp.status === "passed"
                        ? "text-green-600"
                        : insp.status === "failed"
                        ? "text-red-600"
                        : "text-gray-400"
                    }`}
                  >
                    {insp.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contractor contact */}
        {(permit.contractor_name || permit.contractor_company || permit.contractor_phone) && (
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Your Contractor</h2>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600 font-bold text-lg">
                  {(permit.contractor_name || permit.contractor_company || "C").charAt(0)}
                </span>
              </div>
              <div>
                {permit.contractor_name && (
                  <div className="font-semibold text-gray-900">{permit.contractor_name}</div>
                )}
                {permit.contractor_company && (
                  <div className="text-gray-500 text-sm">{permit.contractor_company}</div>
                )}
                {permit.contractor_phone && (
                  <a
                    href={`tel:${permit.contractor_phone}`}
                    className="text-blue-600 text-sm hover:underline mt-0.5 inline-block"
                  >
                    {permit.contractor_phone}
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-8 text-xs text-gray-300">
          Powered by PermitPal · Building permit tracking for contractors
        </div>
      </div>
    </div>
  )
}
