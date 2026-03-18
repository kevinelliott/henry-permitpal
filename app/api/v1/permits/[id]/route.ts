import { NextRequest, NextResponse } from "next/server"
import { createServiceClient } from "@/lib/supabase"

export const dynamic = "force-dynamic"

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const service = createServiceClient()
  const { data, error } = await service
    .from("permits")
    .select("*")
    .eq("id", params.id)
    .single()

  if (error || !data) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json(data)
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json()
  const service = createServiceClient()

  const allowedFields = [
    "status",
    "next_step",
    "permit_number",
    "municipality",
    "estimated_start",
    "estimated_completion",
    "contractor_notes",
    "contractor_name",
    "contractor_company",
    "contractor_phone",
    "description",
  ]

  const updates: Record<string, unknown> = {}
  for (const field of allowedFields) {
    if (field in body) {
      updates[field] = body[field] || null
    }
  }

  const { data, error } = await service
    .from("permits")
    .update(updates)
    .eq("id", params.id)
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ permit: data })
}
