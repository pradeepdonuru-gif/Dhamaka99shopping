import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase";
export async function POST(request:Request){const s=await supabaseServer();await s.auth.signOut();return NextResponse.redirect(new URL("/admin/login",request.url),303);}
