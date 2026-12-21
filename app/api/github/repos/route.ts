import { NextResponse } from "next/server";
import { fetchRepositories } from "@/lib/github-projects";
import { owner } from "@/lib/projects";

export const revalidate = 300;

export async function GET() {
  try {
    return NextResponse.json(await fetchRepositories(owner));
  } catch {
    return NextResponse.json({ error: "GitHub repositories unavailable." }, { status: 502 });
  }
}
