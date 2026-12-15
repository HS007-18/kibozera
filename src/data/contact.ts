import { BRAND } from "./site";

export const CONTACT_INFO = {
  email: BRAND.email,
  emailHref: BRAND.emailHref,
  telephone: BRAND.phoneSchema,
  phoneDisplay: BRAND.phoneDisplay,
  phoneHref: BRAND.phoneHref,
  location: BRAND.locationFull,
  trustCredential: BRAND.legalLine,
} as const;
