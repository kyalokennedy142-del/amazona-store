import { Trash2, Plus, Minus } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import { useCartStore } from '../../store/cartStore';

export default function CartItem({ item }) {
  const { removeItem, updateQuantity } = useCartStore();

  return (
    <div className="flex items-center gap-4 py-4 border-b border-border">
      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded bg-obsidian" />
      <div className="flex-1">
        <h3 className="text-white font-medium">{item.name}</h3>
        <p className="text-gold">{formatCurrency(item.price)}</p>
      </div>
      <div className="flex items-center gap-2 bg-obsidian rounded-lg p-1">
        <button onClick={() => updateQuantity(item._id, item.quantity - 1)} className="p-1 hover:bg-border rounded"><Minus size={14} /></button>
        <span className="text-white w-6 text-center text-sm">{item.quantity}</span>
        <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="p-1 hover:bg-border rounded"><Plus size={14} /></button>
      </div>
      <button onClick={() => removeItem(item._id)} className="text-muted hover:text-red-400 p-2"><Trash2 size={18} /></button>
    </div>
  );
}