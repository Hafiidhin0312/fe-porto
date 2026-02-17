import ProjectCard from "../components/ProjectCard";

const projects = [
  { id: 1, name: "Portfolio App", desc: "React + Spring Boot" },
  { id: 2, name: "Auth API", desc: "JWT Authentication" }
];

export default function Projects() {
  return (
    <section style={{ padding: 40 }}>
      <h2>Projects</h2>
      {projects.map(p => (
        <ProjectCard key={p.id} project={p} />
      ))}
    </section>
  );
}
