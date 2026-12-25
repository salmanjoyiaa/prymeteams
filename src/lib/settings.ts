/** Public contact emails shown in footer / CTAs. */
export const CONTACT_EMAILS = [
  "zach@prymeteams.com",
  "frank@prymeteams.com",
] as const;

/** Display form with capital first letter; keep mailto hrefs lowercase. */
export function formatContactEmailDisplay(email: string) {
  if (!email) return email;
  return email.charAt(0).toUpperCase() + email.slice(1);
}

/** Public phone line shown in the footer and call CTAs, day and after hours. */
export const CONTACT_PHONE = "(878) 786-5854";

/** Build a tel: link, adding the US country code to bare 10-digit numbers. */
export function telHref(phone: string) {
  const digits = phone.replace(/[^+0-9]/g, "");
  return `tel:${/^\d{10}$/.test(digits) ? `+1${digits}` : digits}`;
}

export type SiteSettingsPublic = {
  contactEmail: string;
  contactEmails: readonly string[];
  domain: string;
  officeLocation: string;
  buyOutTerms: string;
  discoveryUrl: string;
};

/** Handoff v2 floating call + contact hours (PRYME_CALL). */
export type CallSettings = {
  phone: string;
  afterPhone: string;
  hoursLabel: string;
  timeZone: string;
  openHour: number;
  closeHour: number;
  openWeekends: boolean;
};

export type PublicSiteBundle = SiteSettingsPublic & { call: CallSettings };

export const DEFAULT_SITE_SETTINGS: SiteSettingsPublic = {
  contactEmail: CONTACT_EMAILS[0],
  contactEmails: CONTACT_EMAILS,
  domain: "prymeteams.com",
  officeLocation: "",
  buyOutTerms: "[BUY-OUT TERMS]",
  discoveryUrl: "/request?intent=discovery",
};

export const DEFAULT_CALL_SETTINGS: CallSettings = {
  phone: CONTACT_PHONE,
  afterPhone: CONTACT_PHONE,
  hoursLabel: "Mon–Fri · 9am–6pm ET",
  timeZone: "America/New_York",
  openHour: 9,
  closeHour: 18,
  openWeekends: false,
};

export const DEFAULT_PUBLIC_SITE: PublicSiteBundle = {
  ...DEFAULT_SITE_SETTINGS,
  call: DEFAULT_CALL_SETTINGS,
};

function resolved(value: string | null | undefined, fallback: string) {
  const trimmed = value?.trim() ?? "";
  if (!trimmed || /^\[[^\]]+\]$/.test(trimmed)) return fallback;
  return trimmed;
}

export function normalizeSettings(
  row: Partial<{
    contact_email: string | null;
    domain: string | null;
    office_location: string | null;
    buy_out_terms: string | null;
    discovery_url: string | null;
    phone: string | null;
    after_phone: string | null;
    hours_label: string | null;
    call_timezone: string | null;
    open_hour: number | null;
    close_hour: number | null;
    open_weekends: boolean | null;
  }> | null,
): PublicSiteBundle {
  return {
    contactEmail: CONTACT_EMAILS[0],
    contactEmails: CONTACT_EMAILS,
    domain: resolved(row?.domain, DEFAULT_SITE_SETTINGS.domain),
    officeLocation: resolved(
      row?.office_location,
      DEFAULT_SITE_SETTINGS.officeLocation,
    ),
    buyOutTerms: resolved(row?.buy_out_terms, DEFAULT_SITE_SETTINGS.buyOutTerms),
    discoveryUrl: resolved(
      row?.discovery_url,
      DEFAULT_SITE_SETTINGS.discoveryUrl,
    ),
    call: {
      phone: CONTACT_PHONE,
      afterPhone: CONTACT_PHONE,
      hoursLabel: resolved(row?.hours_label, DEFAULT_CALL_SETTINGS.hoursLabel),
      timeZone:
        row?.call_timezone?.trim() || DEFAULT_CALL_SETTINGS.timeZone,
      openHour:
        typeof row?.open_hour === "number"
          ? row.open_hour
          : DEFAULT_CALL_SETTINGS.openHour,
      closeHour:
        typeof row?.close_hour === "number"
          ? row.close_hour
          : DEFAULT_CALL_SETTINGS.closeHour,
      openWeekends:
        typeof row?.open_weekends === "boolean"
          ? row.open_weekends
          : DEFAULT_CALL_SETTINGS.openWeekends,
    },
  };
}
