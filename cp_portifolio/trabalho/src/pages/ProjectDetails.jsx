import { useParams } from "react-router-dom";
import projects from "../data/projects";

function ProjectDetails() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === Number(id));

  if (!project) return <p>Projeto não encontrado.</p>;

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-3">{project.title}</h2>
      <img src={project.image} alt={project.title} className="mx-auto mb-4 w-28" />
      <p className="mb-2 text-gray-700">{project.description}</p>
      <p><strong>Tecnologias:</strong> {project.skills.join(", ")}</p>
    </div>
  );
}
export default ProjectDetails;
