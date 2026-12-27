export const STUDIO_EMAIL = "hello@creativerealmdesigns.com";

export interface Lead {
  kind: "contact" | "proposal" | "newsletter";
  email: string;
  name?: string;
  service?: string;
  budget?: string;
  website?: string;
  message?: string;
  /** Honeypot: people never see or fill this. */
  company_fax?: string;
}

/** Resolves true only when the server confirms the message was sent. */
export async function sendLead(lead: Lead): Promise<boolean> {
  try {
    const response = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    });
    return response.ok;
  } catch {
    return false;
  }
}

/** Prefilled email, so nobody has to retype their message if sending fails. */
export function leadMailto(lead: Lead): string {
  const body = [
    lead.message,
    "",
    lead.name && `Name: ${lead.name}`,
    lead.service && `Service: ${lead.service}`,
    lead.budget && `Budget: ${lead.budget}`,
    lead.website && `Website: ${lead.website}`,
  ]
    .filter((line): line is string => typeof line === "string")
    .join("\n");
  const subject = lead.service ? `Project inquiry: ${lead.service}` : "Hello";
  return `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.trim())}`;
}
