import { useState } from 'react';
import { FaWhatsapp, FaTimes, FaShoppingCart, FaCheck } from 'react-icons/fa';

interface Product {
  name: string;
  price: number;
  unit: string;
  image: string;
  origin: string;
}

const ShopModal = ({ isOpen, onClose, product }: { isOpen: boolean; onClose: () => void; product: Product | null }) => {
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerLocation, setCustomerLocation] = useState('');
  const [step, setStep] = useState(1);

  if (!product) return null;

  const handleWhatsAppOrder = () => {
    const message = `*NEW ORDER FROM SHOP*%0A%0A*Customer Details:*%0AName: ${customerName}%0APhone: ${customerPhone}%0ALocation: ${customerLocation}%0A%0A*Order Details:*%0AProduct: ${product.name}%0AQuantity: ${quantity} ${product.unit}%0APrice per unit: KES ${product.price}%0ATotal: KES ${product.price * quantity}%0AOrigin: ${product.origin}%0A%0A*Action:* Place Order`;
    window.open(`https://wa.me/254700000000?text=${message}`, '_blank');
    setStep(3);
    setTimeout(() => {
      onClose();
      setStep(1);
      setQuantity(1);
      setCustomerName('');
      setCustomerPhone('');
      setCustomerLocation('');
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-gradient-to-r from-orange-600 to-orange-500 text-white p-6 rounded-t-2xl flex justify-between items-center">
          <div className="flex items-center gap-2">
            <FaShoppingCart />
            <h2 className="text-xl font-bold">Order {product.name}</h2>
          </div>
          <button onClick={onClose} className="hover:bg-white/20 p-1 rounded-full"><FaTimes /></button>
        </div>

        <div className="p-6">
          {step === 1 && (
            <div>
              <div className="flex items-center gap-4 mb-4">
                <img src={product.image} alt={product.name} className="w-24 h-24 object-cover rounded-lg" />
                <div>
                  <h3 className="text-xl font-bold">{product.name}</h3>
                  <p className="text-orange-600 font-bold">KES {product.price} / {product.unit}</p>
                  <p className="text-sm text-gray-500">{product.origin}</p>
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Quantity ({product.unit})</label>
                <div className="flex items-center gap-3">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 bg-gray-100 rounded-full hover:bg-gray-200">-</button>
                  <span className="text-xl font-bold w-16 text-center">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 bg-gray-100 rounded-full hover:bg-gray-200">+</button>
                </div>
                <p className="text-sm text-gray-500 mt-2">Total: KES {product.price * quantity}</p>
              </div>
              <button onClick={() => setStep(2)} className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition">
                Continue to Checkout →
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 className="text-lg font-bold mb-4">Customer Information</h3>
              <div className="space-y-4">
                <input type="text" placeholder="Full Name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500" />
                <input type="tel" placeholder="Phone Number" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500" />
                <input type="text" placeholder="Delivery Location" value={customerLocation} onChange={(e) => setCustomerLocation(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500" />
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setStep(1)} className="flex-1 bg-gray-200 py-3 rounded-lg font-semibold">Back</button>
                <button onClick={handleWhatsAppOrder} disabled={!customerName || !customerPhone} className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 flex items-center justify-center gap-2">
                  <FaWhatsapp /> Place Order
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCheck className="text-green-600 text-3xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">Order Sent!</h3>
              <p className="text-gray-600">We'll contact you on WhatsApp shortly to confirm your order.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShopModal;
