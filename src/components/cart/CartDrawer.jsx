import { X, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import CartItem from './CartItem';
import { Link } from 'react-router-dom';

export default function CartDrawer({ isOpen, onClose }) {
  const { items, total } = useCartStore();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-surface border-l border-border p-6 flex flex-col shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2"><ShoppingBag /> Your Cart</h2>
          <button onClick={onClose} className="text-muted hover:text-white"><X /></button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-4">
          {items.length === 0 ? (
            <p className="text-muted text-center py-10">Your cart is empty.</p>
          ) : (
            items.map((item) => <CartItem key={item._id} item={item} />)
          )}
        </div>

        {items.length > 0 && (
          <div className="mt-6 border-t border-border pt-4">
            <div className="flex justify-between text-white text-lg font-bold mb-4">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <Link to="/checkout" onClick={onClose} className="block w-full py-3 bg-gold text-obsidian font-bold text-center rounded-lg hover:bg-yellow-400 transition">
              Checkout
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}