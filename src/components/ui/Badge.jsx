export default function Badge({ children, color = 'blue' }) {
  const colors = {
    blue: 'bg-blue-900 text-blue-300',
    green: 'bg-green-900 text-green-300',
    yellow: 'bg-yellow-900 text-yellow-300',
    red: 'bg-red-900 text-red-300',
    purple: 'bg-purple-900 text-purple-300',
  };
  return (
    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${colors[color] || colors.blue}`}>
      {children}
    </span>
  );
}