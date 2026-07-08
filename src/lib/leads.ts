"use client";

import { type AttributionContext } from "./conversions";

export type LeadPayload = {
  form_name: string;
  name: string;
  email: string;
  country_code?: string;
  phone: string;
  service: string;
  contact_preference?: string;
  consent: boolean;
  marketing_opt_in: boolean;
  attribution: AttributionContext;
  context?: Record<string, string | number | boolean>;
};

export type LeadSubmitResult = {
  status: number;
  lead_id?: string;
};

export class LeadSubmitError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "LeadSubmitError";
  }
}

const leadEndpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT?.trim();

function getResponseMessage(body: unknown) {
  if (!body || typeof body !== "object") {
    return undefined;
  }

  const data = body as Record<string, unknown>;
  return typeof data.message === "string" ? data.message : undefined;
}

function getLeadId(body: unknown) {
  if (!body || typeof body !== "object") {
    return undefined;
  }

  const data = body as Record<string, unknown>;
  const leadId = data.lead_id ?? data.leadId ?? data.id;
  return typeof leadId === "string" ? leadId : undefined;
}

function isExplicitlyRejected(body: unknown) {
  if (!body || typeof body !== "object") {
    return false;
  }

  const data = body as Record<string, unknown>;
  return data.accepted === false || data.ok === false || data.success === false;
}

async function readJsonSafely(response: Response) {
  const contentType = response.headers.get("content-type") ?? "";

  if (!contentType.includes("application/json")) {
    return undefined;
  }

  try {
    return await response.json();
  } catch {
    return undefined;
  }
}

export async function submitLead(payload: LeadPayload): Promise<LeadSubmitResult> {
  if (!leadEndpoint) {
    throw new LeadSubmitError("Lead capture is not configured yet. Please call or email Taxblock directly.");
  }

  const response = await fetch(leadEndpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });
  const body = await readJsonSafely(response);

  if (!response.ok || isExplicitlyRejected(body)) {
    throw new LeadSubmitError(getResponseMessage(body) ?? "We could not send your request. Please try again.");
  }

  return {
    status: response.status,
    lead_id: getLeadId(body)
  };
}
