function Input({ label, placeholder, type = 'text', erro }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        className={`rounded-md border px-3 py-2 outline-none focus:ring-2 ${
          erro ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200'
        }`}
      />
      {erro && <span className="text-sm text-red-600">{erro}</span>}
    </label>
  )
}

export default Input
