const projects = [
  {
    title: "Senior Design Capstone",
    type: "Product System",
    category: "product",
    summary:
      "End-to-end product concept that turns a real user problem into requirements, prototypes, validation plans, and a final design package.",
    role: "Role: research, concept development, prototyping, presentation",
    tags: ["User research", "CAD/prototype", "Testing", "Design review"],
  },
  {
    title: "UX Redesign Project",
    type: "Digital Experience",
    category: "ux",
    summary:
      "A redesign case study focused on task flow, information architecture, usability findings, and measurable interface improvements.",
    role: "Role: audit, wireframes, usability testing, high-fidelity UI",
    tags: ["Figma", "Journey maps", "Wireframes", "Usability"],
  },
  {
    title: "Engineering Prototype",
    type: "Buildable Concept",
    category: "engineering",
    summary:
      "A technical prototype that shows constraints, material decisions, iteration logs, and how the design moved toward manufacturability.",
    role: "Role: systems thinking, fabrication, documentation, tradeoff analysis",
    tags: ["Arduino", "3D print", "Sensors", "Iteration"],
  },
  {
    title: "Service Design Study",
    type: "Research + Strategy",
    category: "service",
    summary:
      "A research-led service concept connecting stakeholder needs, journey pain points, opportunity areas, and rollout recommendations.",
    role: "Role: interviews, synthesis, concept testing, storytelling",
    tags: ["Interviews", "Synthesis", "Blueprint", "Strategy"],
  },
];

const skills = [
  {
    name: "Design Methods",
    items: ["User interviews", "Personas", "Journey mapping", "Concept testing"],
  },
  {
    name: "Prototyping",
    items: ["Figma", "CAD", "3D printing", "Arduino"],
  },
  {
    name: "Communication",
    items: ["Design reviews", "Case studies", "Research synthesis", "Pitch decks"],
  },
  {
    name: "Execution",
    items: ["Systems thinking", "Requirements", "Testing plans", "Documentation"],
  },
];

const projectGrid = document.querySelector("#project-grid");
const skillGroups = document.querySelector("#skill-groups");

projectGrid.innerHTML = projects
  .map(
    (project) => `
      <article class="project-card">
        <div class="project-thumb ${project.category}">
          <span class="project-label">${project.type}</span>
        </div>
        <div class="project-body">
          <h3>${project.title}</h3>
          <p>${project.summary}</p>
          <p><strong>${project.role}</strong></p>
          <div class="tag-row" aria-label="${project.title} skills">
            ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
          </div>
        </div>
      </article>
    `
  )
  .join("");

skillGroups.innerHTML = skills
  .map(
    (group) => `
      <article class="skill-group">
        <h3>${group.name}</h3>
        <ul>
          ${group.items.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </article>
    `
  )
  .join("");

document.querySelector("#year").textContent = new Date().getFullYear();
