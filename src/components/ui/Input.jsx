export default function Input({ label, error, ...props }) {
  return (
    <div className="mb-4">
      {label && <label className="block text-sm font-medium text-muted mb-1">{label}</label>}
      <input
        className={`w-full px-3 py-2 bg-obsidian border rounded-lg text-white focus:ring-2 focus:ring-gold outline-none transition ${
          error ? 'border-red-500' : 'border-border'
        }`}
        {...props}
      />
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
}