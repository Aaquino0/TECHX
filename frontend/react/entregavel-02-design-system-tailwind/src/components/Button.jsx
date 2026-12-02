const variantes = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700',
  secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
  danger: 'bg-red-600 text-white hover:bg-red-700',
  outline: 'border border-blue-600 text-blue-600 hover:bg-blue-50',
}

const tamanhos = {
  sm: 'px-3 py-1 text-sm',
  md: 'px-4 py-2',
  lg: 'px-6 py-3 text-lg',
}

function Button({ children, variant = 'primary', size = 'md', onClick }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-md font-medium transition-colors ${variantes[variant]} ${tamanhos[size]}`}
    >
      {children}
    </button>
  )
}

export default Button
