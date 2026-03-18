export type PermitStatus =
  | "draft"
  | "submitted"
  | "under_review"
  | "approved"
  | "in_progress"
  | "inspection_pending"
  | "failed_inspection"
  | "final_inspection"
  | "complete"

export type PermitType =
  | "addition"
  | "renovation"
  | "new_construction"
  | "deck_patio"
  | "electrical"
  | "plumbing"
  | "hvac"
  | "roofing"
  | "demolition"
  | "other"

export type InspectionType =
  | "foundation"
  | "framing"
  | "electrical_rough"
  | "plumbing_rough"
  | "insulation"
  | "drywall"
  | "electrical_final"
  | "plumbing_final"
  | "final"

export type InspectionStatus = "scheduled" | "passed" | "failed" | "cancelled"

export interface Permit {
  id: string
  contractor_id: string
  homeowner_name: string
  homeowner_email: string | null
  address: string
  permit_type: PermitType
  description: string | null
  status: PermitStatus
  token: string
  municipality: string | null
  permit_number: string | null
  estimated_start: string | null
  estimated_completion: string | null
  next_step: string | null
  contractor_notes: string | null
  contractor_name: string | null
  contractor_company: string | null
  contractor_phone: string | null
  created_at: string
  updated_at: string
}

export interface Inspection {
  id: string
  permit_id: string
  inspection_type: InspectionType
  scheduled_date: string | null
  status: InspectionStatus
  inspector_name: string | null
  result_notes: string | null
  created_at: string
}

export const PERMIT_STATUS_LABELS: Record<PermitStatus, string> = {
  draft: "Draft",
  submitted: "Submitted",
  under_review: "Under Review",
  approved: "Approved",
  in_progress: "In Progress",
  inspection_pending: "Inspection Pending",
  failed_inspection: "Failed Inspection",
  final_inspection: "Final Inspection",
  complete: "Complete",
}

export const PERMIT_STATUS_COLORS: Record<PermitStatus, string> = {
  draft: "bg-gray-100 text-gray-700",
  submitted: "bg-blue-100 text-blue-700",
  under_review: "bg-yellow-100 text-yellow-700",
  approved: "bg-green-100 text-green-700",
  in_progress: "bg-indigo-100 text-indigo-700",
  inspection_pending: "bg-orange-100 text-orange-700",
  failed_inspection: "bg-red-100 text-red-700",
  final_inspection: "bg-purple-100 text-purple-700",
  complete: "bg-emerald-100 text-emerald-700",
}

export const PERMIT_TYPE_LABELS: Record<PermitType, string> = {
  addition: "Room Addition",
  renovation: "Renovation",
  new_construction: "New Construction",
  deck_patio: "Deck / Patio",
  electrical: "Electrical",
  plumbing: "Plumbing",
  hvac: "HVAC",
  roofing: "Roofing",
  demolition: "Demolition",
  other: "Other",
}

export const INSPECTION_TYPE_LABELS: Record<InspectionType, string> = {
  foundation: "Foundation",
  framing: "Framing",
  electrical_rough: "Electrical Rough-in",
  plumbing_rough: "Plumbing Rough-in",
  insulation: "Insulation",
  drywall: "Drywall",
  electrical_final: "Electrical Final",
  plumbing_final: "Plumbing Final",
  final: "Final Inspection",
}

// Ordered stages for progress visualization
export const STATUS_STAGES: PermitStatus[] = [
  "submitted",
  "under_review",
  "approved",
  "in_progress",
  "inspection_pending",
  "complete",
]
