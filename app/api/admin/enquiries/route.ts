import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getSiteContent } from "@/lib/cms";
import { getAllEnquiriesDirect } from "@/lib/enquiries";
import { getSmtpConfigStatus } from "@/lib/mail";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const [items, site] = await Promise.all([
      getAllEnquiriesDirect(),
      getSiteContent(),
    ]);
    return NextResponse.json({
      items,
      smtpStatus: getSmtpConfigStatus(site.firm.contact.email),
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to load enquiries.",
      },
      { status: 500 }
    );
  }
}
