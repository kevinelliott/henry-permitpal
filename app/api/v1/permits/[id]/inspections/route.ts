import { NextRequest, NextResponse } from "next/server"
import { createServiceClient } from "@/lib/supabase"

export const dynamic = "force-dynamic"

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const service = createServiceClient()
  const { data, error } = await service
    .from("inspections")
    .select("*")
    .eq("permit_id", params.id)
    .order("scheduled_date", { ascending: true })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ inspections: data || [] })
}

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json()
  const { inspection_type, scheduled_date, inspector_name } = body

  if (!inspection_type) {
    return NextResponse.json({ error: "inspection_type is required" }, { status: 400 })
  }

  const service = createServiceClient()
  const { data, error } = await service
    .from("inspections")
    .insert({
      permit_id: params.id,
      inspection_type,
      scheduled_date: scheduled_date || null,
      inspector_name: inspector_name || null,
      status: "scheduled",
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ inspection: data }, { status: 201 })
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json()
  const { inspection_id, status, result_notes } = body

  if (!inspection_id || !status) {
    return NextResponse.json({ error: "inspection_id and status required" }, { status: 400 })
  }

  const service = createServiceClient()
  const { data, error } = await service
    .from("inspections")
    .update({ status, result_notes: result_notes || null })
    .eq("id", inspection_id)
    .eq("permit_id", params.id)
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ inspection: data })
}
