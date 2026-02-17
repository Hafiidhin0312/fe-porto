export default function ProjectCard({ project }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: 20, marginBottom: 10 }}>
      <h3>{project.name}</h3>
      <p>{project.desc}</p>
    </div>
  );
}
