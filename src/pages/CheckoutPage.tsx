import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Page } from '../types';

interface CheckoutPageProps {
  onNavigate: (page: Page) => void;
}

const DELIVERY_FEE = 40;

// IMPORTANT: Replace this with your Google Apps Script Web App URL after deployment
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxMhjK5ymIZlfVxAYAqXXXggkdUWqXtl3GMLxER7eggITX0uQRQi-JsundiVZll5Z5jcA/exec';

export default function CheckoutPage({ onNavigate }: CheckoutPageProps) {
  const { items, total, clearCart } = useCart();
  const [status, setStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');

  // Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    apartment: '',
    locality: '',
    pinCode: '',
    paymentMethod: 'upi'
  });

  // Validation state
  const [errors, setErrors] = useState<Record<string, string>>({});

  const grandTotal = total + (items.length > 0 ? DELIVERY_FEE : 0);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.locality) newErrors.locality = 'Please select a locality';
    if (!formData.pinCode.trim()) newErrors.pinCode = 'PIN code is required';
    if (formData.pinCode && !/^\d{6}$/.test(formData.pinCode)) newErrors.pinCode = 'PIN must be 6 digits';
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setStatus('processing');

    const orderId = `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    const orderTime = new Date().toLocaleString();
    const orderDetails = items.map(i => `${i.name} (x${i.quantity})`).join(', ');

    const payload = {
      orderId,
      customerName: `${formData.firstName} ${formData.lastName}`,
      phone: formData.phone,
      address: `${formData.address}${formData.apartment ? ', ' + formData.apartment : ''}`,
      locality: formData.locality,
      orderDetails,
      orderTime,
      paymentMethod: formData.paymentMethod === 'upi' ? 'UPI / QR Code' : 'Cash on Delivery',
      totalAmount: grandTotal
    };

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      setStatus('success');
      clearCart();
    } catch (error) {
      console.error('Error submitting order:', error);
      setStatus('error');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target as any;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  if (items.length === 0 && status === 'idle') {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center bg-rice px-6 text-center">
        <h2 className="font-serif text-4xl text-charcoal mb-4">Your cart is empty.</h2>
        <p className="font-sans text-sm text-charcoal/60 mb-8">Please add items to your cart before proceeding.</p>
        <button
          onClick={() => onNavigate('menu')}
          className="font-sans text-sm tracking-widest uppercase text-charcoal border-b border-charcoal pb-1 hover:text-terracotta-700 hover:border-terracotta-700 transition-colors"
        >
          Return to Menu
        </button>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center bg-rice px-6 text-center">
        <p className="font-sans text-sm tracking-[0.3em] uppercase text-leaf-600 mb-6 font-medium">Order Confirmed</p>
        <h2 className="font-serif text-5xl md:text-6xl text-charcoal mb-6">Thank You.</h2>
        <p className="font-sans text-sm text-charcoal/60 leading-relaxed max-w-md mx-auto mb-10">
          Your order has been received by our kitchen and recorded. We are preparing it fresh and will dispatch it shortly.
        </p>
        <button
          onClick={() => onNavigate('home')}
          className="px-8 py-4 bg-charcoal text-rice font-sans text-sm tracking-widest uppercase hover:bg-terracotta-800 transition-colors duration-300"
        >
          Return Home
        </button>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center bg-rice px-6 text-center">
        <h2 className="font-serif text-5xl md:text-6xl text-charcoal mb-6">Something went wrong.</h2>
        <p className="font-sans text-sm text-charcoal/60 leading-relaxed max-w-md mx-auto mb-10">
          Your order couldn't be placed. Please try again or contact us directly.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="px-8 py-4 bg-charcoal text-rice font-sans text-sm tracking-widest uppercase hover:bg-terracotta-800 transition-colors duration-300"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-rice font-sans pt-24 md:pt-32 pb-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-16 lg:px-24">

        <div className="mb-16 border-b border-charcoal/10 pb-8">
          <p className="font-sans text-sm tracking-[0.3em] uppercase text-charcoal/50 mb-4">Secure Checkout</p>
          <h1 className="font-serif text-5xl md:text-6xl text-charcoal">Final Details.</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">

          {/* Form */}
          <div className="lg:col-span-7">
            <form id="checkout-form" onSubmit={handleSubmit} className="space-y-12">

              {/* Contact */}
              <section>
                <h2 className="font-serif text-2xl text-charcoal mb-6">1. Contact Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col">
                    <label className="font-sans text-sm tracking-widest uppercase text-charcoal/60 mb-2">First Name</label>
                    <input
                      required
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className={`bg-transparent border-b border-charcoal/20 py-2 font-serif text-lg text-charcoal focus:outline-none focus:border-charcoal transition-colors ${errors.firstName ? 'border-terracotta-600' : ''}`}
                      placeholder="John"
                    />
                    {errors.firstName && <span className="text-xs text-terracotta-600">{errors.firstName}</span>}
                  </div>
                  <div className="flex flex-col">
                    <label className="font-sans text-sm tracking-widest uppercase text-charcoal/60 mb-2">Last Name</label>
                    <input
                      required
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className={`bg-transparent border-b border-charcoal/20 py-2 font-serif text-lg text-charcoal focus:outline-none focus:border-charcoal transition-colors ${errors.lastName ? 'border-terracotta-600' : ''}`}
                      placeholder="Doe"
                    />
                    {errors.lastName && <span className="text-xs text-terracotta-600">{errors.lastName}</span>}
                  </div>
                  <div className="flex flex-col md:col-span-2">
                    <label className="font-sans text-sm tracking-widest uppercase text-charcoal/60 mb-2">Phone Number</label>
                    <input
                      required
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`bg-transparent border-b border-charcoal/20 py-2 font-serif text-lg text-charcoal focus:outline-none focus:border-charcoal transition-colors ${errors.phone ? 'border-terracotta-600' : ''}`}
                      placeholder="+91 98308 80003"
                    />
                    {errors.phone && <span className="text-xs text-terracotta-600">{errors.phone}</span>}
                  </div>
                </div>
              </section>

              {/* Delivery */}
              <section>
                <h2 className="font-serif text-2xl text-charcoal mb-6">2. Delivery Address</h2>
                <div className="grid grid-cols-1 gap-8">
                  <div className="flex flex-col">
                    <label className="font-sans text-sm tracking-widest uppercase text-charcoal/60 mb-2">Street Address</label>
                    <input
                      required
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className={`bg-transparent border-b border-charcoal/20 py-2 font-serif text-lg text-charcoal focus:outline-none focus:border-charcoal transition-colors ${errors.address ? 'border-terracotta-600' : ''}`}
                      placeholder="123 Main St, Sector III"
                    />
                    {errors.address && <span className="text-xs text-terracotta-600">{errors.address}</span>}
                  </div>
                  <div className="flex flex-col">
                    <label className="font-sans text-sm tracking-widest uppercase text-charcoal/60 mb-2">Apartment, suite, etc. (optional)</label>
                    <input
                      type="text"
                      name="apartment"
                      value={formData.apartment}
                      onChange={handleInputChange}
                      className="bg-transparent border-b border-charcoal/20 py-2 font-serif text-lg text-charcoal focus:outline-none focus:border-charcoal transition-colors"
                      placeholder="Apt 4B"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-8">
                    <div className="flex flex-col">
                      <label className="font-sans text-sm tracking-widest uppercase text-charcoal/60 mb-2">Area / Locality</label>
                      <select
                        required
                        name="locality"
                        value={formData.locality}
                        onChange={handleInputChange}
                        className={`bg-transparent border-b border-charcoal/20 py-2 font-serif text-lg text-charcoal focus:outline-none focus:border-charcoal transition-colors cursor-pointer appearance-none rounded-none ${errors.locality ? 'border-terracotta-600' : ''}`}
                      >
                        <option value="">Select Area...</option>
                        <option value="salt-lake">Salt Lake</option>
                        <option value="new-town">New Town</option>
                        <option value="lake-town">Lake Town</option>
                        <option value="bidhannagar">Bidhannagar</option>
                        <option value="other">Other Area</option>
                      </select>
                      {errors.locality && <span className="text-xs text-terracotta-600">{errors.locality}</span>}
                    </div>
                    <div className="flex flex-col">
                      <label className="font-sans text-sm tracking-widest uppercase text-charcoal/60 mb-2">PIN Code</label>
                      <input
                        required
                        type="text"
                        name="pinCode"
                        value={formData.pinCode}
                        onChange={handleInputChange}
                        className={`bg-transparent border-b border-charcoal/20 py-2 font-serif text-lg text-charcoal focus:outline-none focus:border-charcoal transition-colors ${errors.pinCode ? 'border-terracotta-600' : ''}`}
                        placeholder="700106"
                      />
                      {errors.pinCode && <span className="text-xs text-terracotta-600">{errors.pinCode}</span>}
                    </div>
                  </div>
                </div>
              </section>

              {/* Payment */}
              <section>
                <h2 className="font-serif text-2xl text-charcoal mb-6">3. Payment Method</h2>
                <div className="space-y-4">
                  <label className="flex items-center gap-4 p-4 border border-charcoal/20 cursor-pointer hover:border-charcoal transition-colors">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={formData.paymentMethod === 'upi'}
                      onChange={handleInputChange}
                      className="w-4 h-4 accent-charcoal text-charcoal bg-transparent border-charcoal/30"
                    />
                    <span className="font-sans text-sm tracking-widest uppercase text-charcoal">UPI / QR Code (On Delivery)</span>
                  </label>
                  <label className="flex items-center gap-4 p-4 border border-charcoal/10 cursor-pointer hover:border-charcoal transition-colors">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cash"
                      checked={formData.paymentMethod === 'cash'}
                      onChange={handleInputChange}
                      className="w-4 h-4 accent-charcoal text-charcoal bg-transparent border-charcoal/30"
                    />
                    <span className="font-sans text-sm tracking-widest uppercase text-charcoal/60">Cash on Delivery</span>
                  </label>
                </div>
              </section>

            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-32 bg-charcoal/5 p-8 border border-charcoal/10">
              <h3 className="font-serif text-2xl text-charcoal mb-6">Order Summary</h3>

              <ul className="space-y-4 mb-8">
                {items.map(item => (
                  <li key={item.id} className="flex justify-between items-start gap-4 pb-4 border-b border-charcoal/10 last:border-0 last:pb-0">
                    <div className="flex-1">
                      <p className="font-sans text-sm tracking-widest uppercase text-charcoal leading-relaxed">{item.name}</p>
                      <p className="font-sans text-xs text-charcoal/50 mt-1">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-serif text-lg text-charcoal">₹{item.price * item.quantity}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-3 pt-6 border-t border-charcoal/20 font-sans text-sm tracking-widest uppercase">
                <div className="flex justify-between text-charcoal/60">
                  <span>Subtotal</span>
                  <span className="font-serif text-lg text-charcoal/80 normal-case">₹{total}</span>
                </div>
                <div className="flex justify-between text-charcoal/60">
                  <span>Delivery</span>
                  <span className="font-serif text-lg text-charcoal/80 normal-case">₹{DELIVERY_FEE}</span>
                </div>
                <div className="flex justify-between text-charcoal pt-4 border-t border-charcoal/20">
                  <span className="font-semibold">Total</span>
                  <span className="font-serif text-2xl text-terracotta-800 normal-case">₹{grandTotal}</span>
                </div>
              </div>

              <button
                type="submit"
                form="checkout-form"
                disabled={status === 'processing'}
                className="w-full mt-10 bg-charcoal text-rice font-sans text-sm tracking-widest uppercase py-4 transition-all duration-300 hover:bg-terracotta-800 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'processing' ? 'Recording Order...' : 'Place Order'}
              </button>

              {status === 'processing' && (
                <p className="mt-4 text-[10px] text-center uppercase tracking-widest text-charcoal/40 animate-pulse">
                  Connecting to kitchen sheets...
                </p>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
