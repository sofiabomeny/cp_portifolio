import { useMemo, useState } from "react";
import projects from "../data/projects";
import { Link } from "react-router-dom";

function Projects() {
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState("Todos");

  // Lista de tags únicas (tecnologias) + "Todos"
  const tags = useMemo(() => {
    const set = new Set(["Todos"]);
    projects.forEach(p => p.skills.forEach(s => set.add(s)));
    return Array.from(set);
  }, []);

  // Filtro por busca + tag
  const filtered = projects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchesTag =
      activeTag === "Todos" ? true : p.skills.includes(activeTag);
    return matchesSearch && matchesTag;
  });

  return (
    <section className="mt-10">
      {/* Cabeçalho / Hero */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-gray-800">
          Projetos
        </h2>
        <p className="text-gray-600 mt-2">
          Seleção de trabalhos acadêmicos com foco em front-end, prototipagem e boas práticas.
        </p>
      </div>

      {/* Barra de busca + filtros */}
      <div className="flex flex-col items-center gap-4 mb-10">
        <input
          type="text"
          placeholder="🔍 Buscar projeto por nome ou descrição…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-3 w-full max-w-xl rounded-full border border-gray-300 bg-white/90 shadow-sm
                     focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-rose-300"
          aria-label="Buscar projeto"
        />

        <div className="flex flex-wrap justify-center gap-2">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-4 py-1.5 rounded-full text-sm transition
                ${activeTag === tag
                  ? "bg-rose-500 text-white shadow"
                  : "bg-rose-100 text-rose-700 hover:bg-rose-200"}`}
              aria-pressed={activeTag === tag}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Grid de cards */}
      <div className="grid sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {filtered.length > 0 ? (
          filtered.map((p) => (
            <Link
              key={p.id}
              to={`/projects/${p.id}`}
              className="group relative rounded-2xl bg-white/80 backdrop-blur
                         ring-1 ring-rose-100 shadow-md hover:shadow-rose-200
                         transition-all overflow-hidden hover:-translate-y-1"
            >
              {/* Cabeçalho decorado (sem imagem): degradê + emoji grande */}
              <div
                className="h-28 flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${p.gradient.from}, ${p.gradient.to})`,
                }}
                aria-hidden="true"
              >
                <span className="text-5xl drop-shadow-sm group-hover:scale-110 transition-transform">
                  {p.emoji}
                </span>
              </div>

              {/* Corpo do card */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-900">
                  {p.title}
                </h3>
                <p className="mt-2 text-gray-600 leading-relaxed">
                  {p.description}
                </p>

                {/* Badges */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-rose-50 border border-rose-100 text-rose-700
                                 px-3 py-1 rounded-full text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* CTA discreto */}
                <div className="mt-5 flex justify-end">
                  <span className="text-rose-600 text-sm font-medium group-hover:underline">
                    Ver detalhes →
                  </span>
                </div>
              </div>

              {/* brilho suave ao hover */}
              <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100
                              transition bg-gradient-to-br from-white/0 via-white/0 to-white/30" />
            </Link>
          ))
        ) : (
          <p className="text-gray-600 italic text-center col-span-full">
            Nenhum projeto localizado.
          </p>
        )}
      </div>
    </section>
  );
}

export default Projects;
