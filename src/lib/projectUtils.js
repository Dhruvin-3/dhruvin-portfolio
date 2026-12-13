/** @param {{ caseStudyUrl?: string, liveUrl?: string }} project */
export function getProjectHref(project) {
  if (project.caseStudyUrl) return project.caseStudyUrl;
  return project.liveUrl || '#';
}
