import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { deleteEnquiryById, updateEnquiryStatus } from "@/lib/enquiries";
import type { EnquiryStatus } from "@/lib/cms-types";

const ALLOWED_STATUSES: ReadonlySet<EnquiryStatus> = new Set([
  "new",
  "reviewed",
  "archived",
]);

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = (await request.json()) as { status?: string };
    const status = body.status as EnquiryStatus | undefined;

    if (!status || !ALLOWED_STATUSES.has(status)) {
      return NextResponse.json(
        { error: "Status must be new, reviewed, or archived." },
        { status: 400 }
      );
    }

    const item = await updateEnquiryStatus(id, status);
    if (!item) {
      return NextResponse.json(
        { error: "Enquiry not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, item });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to update enquiry.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const deleted = await deleteEnquiryById(id);
    if (!deleted) {
      return NextResponse.json(
        { error: "Enquiry not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to delete enquiry.",
      },
      { status: 500 }
    );
  }
}
