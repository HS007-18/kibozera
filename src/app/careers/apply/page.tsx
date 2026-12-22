import type { Metadata } from "next";
import { headers } from "next/headers";
import ApplicationForm from "@/components/careers/ApplicationForm";
import { CAREER_DOMAINS, SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Apply for Internship",
  description:
    "Apply for an internship at Kibozera across Full-Stack Software Development, UI/UX & Product Design, AI & Machine Learning, Generative AI & LLMs, Backend & API Engineering, and Business Process Automation.",
  alternates: {
    canonical: `${SITE_URL}/careers/apply`,
  },
};

export default async function CareersApplyPage({
  searchParams,
}: {
  searchParams: Promise<{ domain?: string }>;
}) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const resolvedSearchParams = await searchParams;
  const requestedSlug = resolvedSearchParams.domain?.trim();
  const matchedDomain = requestedSlug
    ? CAREER_DOMAINS.find((item) => item.slug === requestedSlug)?.title ?? ""
    : "";

  return <ApplicationForm nonce={nonce} initialDomain={matchedDomain} />;
}
