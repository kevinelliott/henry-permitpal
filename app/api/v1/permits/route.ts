import { NextRequest, NextResponse } from "next/server"
import { createServiceClient, getSupabase } from "@/lib/supabase"
import { nanoid } from "nanoid"

export const dynamic = "force-dynamic"

export async function GET(req: NextRequest) {
  // Get current user from auth header / cookie
  const authHeader = req.headers.get("authorization") || ""
  const token = authHeader.replace("Bearer ", "")

  // Use service client and filter by contractor_id via user token
  const supabase = getSupabase()
  const { data: { user }, error: authError } = await supabase.auth.getUser(token)

  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const service = createServiceClient()
  const { data, error } = await service
    .from("permits")
    .select("*")
    .eq("contractor_id", user.id)
    .order("updated_at", { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ permits: data })
}

export async function POST(req: NextRequest) {
  const authHeader = req.headers.get("authorization") || ""
  const token = authHeader.replace("Bearer ", "")

  const supabase = getSupabase()
  const { data: { user }, error: authError } = await supabase.auth.getUser(token)

  // For client-side calls without explicit auth header, try cookie-based session
  let userId = user?.id
  if (!userId) {
    // Allow the client to pass contractor_id directly when using cookie auth
    // This is handled by RLS on Supabase side
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await req.json()
  const {
    homeowner_name,
    homeowner_email,
    address,
    permit_type,
    description,
    municipality,
    permit_number,
    estimated_start,
    estimated_completion,
    next_step,
    contractor_name,
    contractor_company,
    contractor_phone,
  } = body

  if (!homeowner_name || !address) {
    return NextResponse.json({ error: "homeowner_name and address are required" }, { status: 400 })
  }

  const service = createServiceClient()
  const { data, error } = await service
    .from("permits")
    .insert({
      contractor_id: userId,
      homeowner_name,
      homeowner_email: homeowner_email || null,
      address,
      permit_type: permit_type || "renovation",
      description: description || null,
      status: "draft",
      token: nanoid(12),
      municipality: municipality || null,
      permit_number: permit_number || null,
      estimated_start: estimated_start || null,
      estimated_completion: estimated_completion || null,
      next_step: next_step || null,
      contractor_name: contractor_name || null,
      contractor_company: contractor_company || null,
      contractor_phone: contractor_phone || null,
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ permit: data }, { status: 201 })
}
