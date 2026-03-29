// src/components/ui/Button.tsx
export default function Button({ children, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className="bg-blue-500 text-white px-4 py-2 rounded"
    >
      {children}
    </button>
  )
}