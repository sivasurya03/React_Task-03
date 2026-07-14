export function initTasksFor(projectName: string) {
  return [
    { title: `Kickoff for ${projectName}`, desc: "Align scope and timeline with stakeholders.", col: 0 },
    { title: "Wireframes", desc: "Low-fidelity flows for core screens.", col: 0 },
    { title: "Component Library", desc: "Set up design tokens and base components.", col: 1 },
    { title: "API Integration", desc: "Connect endpoints and handle error states.", col: 1 },
    { title: "QA Pass", desc: "Cross-browser and device testing complete.", col: 2 },
    { title: "Launch Checklist", desc: "Final review before go-live.", col: 2 },
  ];
}
