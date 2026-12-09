function Card({ titulo, subtitulo, descricao, tags = [], link }) {
  return (
    <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      {subtitulo && <p className="text-sm text-indigo-600 dark:text-indigo-300">{subtitulo}</p>}
      <h3 className="mt-1 text-lg font-semibold">{titulo}</h3>
      <p className="mt-2 flex-1 text-slate-600 dark:text-slate-300">{descricao}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs dark:bg-slate-700">
            {tag}
          </span>
        ))}
      </div>

      {link && (
        <a href={link} target="_blank" rel="noreferrer" className="mt-4 text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-300">
          Ver no GitHub →
        </a>
      )}
    </div>
  )
}

export default Card
