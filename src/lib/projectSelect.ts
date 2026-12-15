import type { ProjectType } from "@/data/site";

export const SELECT_PROJECT_EVENT = "kibozera:select-project";

export function selectProjectAndScroll(projectType: ProjectType) {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent<ProjectType>(SELECT_PROJECT_EVENT, { detail: projectType })
  );

  const contactEl = document.getElementById("contact");
  if (contactEl) {
    contactEl.scrollIntoView({ behavior: "smooth" });
  }
}
