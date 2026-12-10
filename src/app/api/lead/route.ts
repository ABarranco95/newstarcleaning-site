import { NextRequest, NextResponse } from "next/server";
import { isAcceptedLeadReceipt } from "@/lib/leadReceipt";
import { specificDeadlineError } from "@/lib/assistedIntakeValidation";

// Proxy leads to Apex CRM: keeps secrets server-side and gives the website a
// stable submit URL even if the CRM host changes later.
const APEX_LEAD_URL = process.env.APEX_LEAD_URL || "https://apex-crm-abarranco95-s-team.vercel.app/api/public/lead";
const APEX_LEAD_INTAKE_SECRET =
  process.env.APEX_LEAD_INTAKE_SECRET || process.env.APEX_PUBLIC_API_KEY || "";

function text(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : "";
}

function validPhone(value: string) {
  return value.replace(/\D/g, "").length >= 10;
}

function validEmail(value: string) {
  return !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function forwardedHeaders(req: NextRequest) {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  const forwardedFor = req.headers.get("x-forwarded-for");
  const realIp = req.headers.get("x-real-ip");
  const userAgent = req.headers.get("user-agent");

  if (forwardedFor) headers["x-forwarded-for"] = forwardedFor;
  const clientIp = forwardedFor?.split(",")[0].trim();
  if (clientIp) headers["x-nsc-client-ip"] = clientIp;
  if (realIp) headers["x-real-ip"] = realIp;
  if (userAgent) headers["x-source-user-agent"] = userAgent;

  if (APEX_LEAD_INTAKE_SECRET) {
    headers.Authorization = `Bearer ${APEX_LEAD_INTAKE_SECRET}`;
  } else {
    headers.Origin = "https://newstarcleaning.com";
  }

  return headers;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
    }
    const name = text(body.name);
    const phone = text(body.phone);
    const email = text(body.email);

    const isLegacyCommercialHoneypot =
      Boolean(text(body.company)) &&
      /commercial|post_construction|walkthrough/i.test(text(body.sourceForm) || text(body.source));
    if (text(body.quoteWebsiteUrl) || isLegacyCommercialHoneypot) {
      return NextResponse.json({ success: true, filtered: true });
    }

    const isHolidayExitOffer = text(body.sourceForm) === "holiday_exit_offer";
    if (isHolidayExitOffer) {
      const hasValidPhone = Boolean(phone) && validPhone(phone);
      const hasValidEmail = Boolean(email) && validEmail(email);

      if (!hasValidPhone && !hasValidEmail) {
        return NextResponse.json(
          { error: "Please enter a valid 10-digit mobile number or email address." },
          { status: 400 },
        );
      }

      if (hasValidPhone) {
        const forwardedBody = { ...body };
        delete forwardedBody.offer;
        const holidayRes = await fetch(APEX_LEAD_URL, {
          method: "POST",
          redirect: "error",
          signal: AbortSignal.timeout(15000),
          headers: forwardedHeaders(req),
          body: JSON.stringify({
            ...forwardedBody,
            name: name || "Holiday Offer Visitor",
            phone,
            email: hasValidEmail ? email : undefined,
            source: "holiday_exit_offer",
            sourceForm: "holiday_exit_offer",
            bookingIntent: "holiday_exit_offer",
            service: text(body.service) || "Deep or move-out cleaning",
            city: text(body.city) || text(body.landingCity) || "Fresno",
            message:
              text(body.message) ||
              "Requested $30 off holiday deep or move-out clean (tag: holiday_exit_offer).",
            consentText:
              text(body.consentText) ||
              "Visitor requested the $30 off holiday deep or move-out clean discount via exit offer.",
            websiteApiVersion: "2026-07-30-idempotent-canonical-v2",
          }),
        });

        if (!holidayRes.ok) {
          console.error("Apex CRM holiday exit lead intake failed:", { status: holidayRes.status });
          return NextResponse.json(
            { error: "Unable to save your holiday offer right now. Please try again or call (559) 785-2822." },
            { status: holidayRes.status },
          );
        }

        const holidayReceipt: unknown = await holidayRes.json().catch(() => null);
        if (!isAcceptedLeadReceipt(holidayReceipt)) {
          return NextResponse.json(
            { error: "We could not confirm your holiday offer. Please retry or call (559) 785-2822." },
            { status: 502 },
          );
        }

        return NextResponse.json(
          {
            success: true,
            channel: "sms",
            metadata: { apex: { configured: true, success: true, status: holidayRes.status } },
          },
          { status: 201 },
        );
      }

      // Email-only holiday exit offer: route server-side to Apex's progressive save-quote
      // endpoint (accepts email-only leads cleanly without requiring a phone number).
      const saveQuoteUrl = new URL("/api/public/bookings/save-quote", APEX_LEAD_URL).toString();
      const rawService = (text(body.service) || text(body.landingService) || "").toLowerCase();
      const quoteServiceType = rawService.includes("move") ? "MOVE_OUT" : "DEEP";
      const attrRecord: Record<string, string> = {
        offer_tag: "holiday_exit_offer",
        source: "holiday_exit_offer",
      };
      for (const key of [
        "utm_source",
        "utm_medium",
        "utm_campaign",
        "utm_content",
        "utm_term",
        "gclid",
        "gbraid",
        "wbraid",
        "fbclid",
        "firstLandingPage",
        "firstReferrer",
        "page",
        "landingService",
        "landingCity",
      ]) {
        const val = text(body[key]);
        if (val) attrRecord[key] = val.slice(0, 1024);
      }

      const rawSession = text(body.funnelSessionId);
      const validSessionUuid =
        rawSession && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(rawSession)
          ? rawSession
          : undefined;

      const emailRes = await fetch(saveQuoteUrl, {
        method: "POST",
        redirect: "error",
        signal: AbortSignal.timeout(15000),
        headers: forwardedHeaders(req),
        body: JSON.stringify({
          firstName: name || "Holiday Offer",
          email,
          consentAccepted: true,
          consentText:
            "Visitor requested $30 off holiday deep or move-out clean via exit offer (tag: holiday_exit_offer).",
          ...(validSessionUuid ? { funnelSessionId: validSessionUuid } : {}),
          quoteScope: {
            serviceType: quoteServiceType,
            frequency: "ONE_TIME",
            beds: 3,
            baths: 2,
            halfBaths: 0,
            propertyType: "house",
            condition: "normal",
            hasPets: false,
            addons: [],
            city: text(body.city) || text(body.landingCity) || "Fresno",
          },
          attribution: attrRecord,
        }),
      });

      if (!emailRes.ok) {
        console.error("Apex CRM holiday exit email intake failed:", { status: emailRes.status });
        return NextResponse.json(
          { error: "Unable to save your holiday offer right now. Please try again or call (559) 785-2822." },
          { status: emailRes.status },
        );
      }

      const emailReceipt: unknown = await emailRes.json().catch(() => null);
      if (!isAcceptedLeadReceipt(emailReceipt)) {
        return NextResponse.json(
          { error: "We could not confirm your holiday offer. Please retry or call (559) 785-2822." },
          { status: 502 },
        );
      }

      return NextResponse.json(
        {
          success: true,
          channel: "email",
          metadata: { apex: { configured: true, success: true, status: emailRes.status } },
        },
        { status: 201 },
      );
    }

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Name and phone are required" },
        { status: 400 }
      );
    }

    if (!validPhone(phone)) {
      return NextResponse.json(
        { error: "Please enter a valid phone number." },
        { status: 400 }
      );
    }

    if (!validEmail(email) || (body.contactPreference === "email" && !email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const deadlineError = specificDeadlineError(body);
    if (deadlineError) {
      return NextResponse.json({ error: deadlineError }, { status: 400 });
    }

    // New requests must not reintroduce retired incentives through a stale tab.
    const forwardedBody = { ...body };
    delete forwardedBody.offer;
    const apexRes = await fetch(APEX_LEAD_URL, {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(15000),
      headers: forwardedHeaders(req),
      body: JSON.stringify({
        ...forwardedBody,
        name,
        phone,
        email: email || undefined,
        source: text(body.source) || "newstarcleaning.com",
        consentText: text(body.consentText) || undefined,
        websiteApiVersion: "2026-07-30-idempotent-canonical-v2",
      }),
    });

    if (!apexRes.ok) {
      console.error("Apex CRM lead intake failed:", { status: apexRes.status });
      return NextResponse.json(
        { error: "Unable to submit lead. Please try again or call us." },
        { status: apexRes.status }
      );
    }

    const receipt: unknown = await apexRes.json().catch(() => null);
    if (!isAcceptedLeadReceipt(receipt)) {
      return NextResponse.json({ error: "We could not confirm receipt. Please retry or call us." }, { status: 502 });
    }

    const rawHandoffToken =
      receipt && typeof receipt === "object" && !Array.isArray(receipt)
        ? (receipt as Record<string, unknown>).handoffToken
        : undefined;
    const handoffToken =
      typeof rawHandoffToken === "string" && /^[A-Za-z0-9._-]{20,1024}$/.test(rawHandoffToken)
        ? rawHandoffToken
        : undefined;

    return NextResponse.json(
      {
        success: true,
        ...(handoffToken ? { handoffToken } : {}),
        metadata: { apex: { configured: true, success: true, status: apexRes.status } },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Lead proxy error:", { name: error instanceof Error ? error.name : "UnknownError" });
    return NextResponse.json(
      { error: "Something went wrong. Please call or text us at (559) 785-2822." },
      { status: 500 }
    );
  }
}
