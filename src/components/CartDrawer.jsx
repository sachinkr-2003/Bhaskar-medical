import { useState } from 'react'
import {
  ArrowRight,
  Bike,
  CheckCircle2,
  MapPin,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Store,
  Trash2,
  User,
  X,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/cartStore'
import { STORE_INFO } from '../data/pharmacyData'
import { WhatsAppIcon } from './SocialIcons'

function CartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalItems,
    subtotal,
  } = useCart()

  const [deliveryType, setDeliveryType] = useState('delivery')
  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    address: '',
  })
  const [orderPlaced, setOrderPlaced] = useState(null)

  if (!isCartOpen) return null

  const deliveryFee =
    deliveryType === 'pickup' || subtotal === 0 || subtotal >= 499 ? 0 : 40
  const grandTotal = subtotal + deliveryFee

  const buildWhatsAppOrderUrl = () => {
    const lines = items.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.quantity} x ₹${item.price}) = ₹${
          item.quantity * item.price
        }`
    )
    const msg = [
      'Hello City Care Medical Store, I would like to place an order:',
      '',
      ...lines,
      '',
      `Delivery Mode: ${
        deliveryType === 'delivery' ? 'Home Delivery' : 'Store Pickup'
      }`,
      `Subtotal: ₹${subtotal}`,
      `Delivery Charge: ${deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}`,
      `Total Payable: ₹${grandTotal}`,
      customer.name ? `Name: ${customer.name}` : '',
      customer.phone ? `Phone: ${customer.phone}` : '',
      deliveryType === 'delivery' && customer.address
        ? `Address: ${customer.address}`
        : '',
    ]
      .filter(Boolean)
      .join('\n')

    return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
      msg
    )}`
  }

  const handleConfirmOrder = (e) => {
    e.preventDefault()
    if (!items.length || !customer.name.trim() || !customer.phone.trim()) return
    const orderId = `CC-${String(Date.now()).slice(-6)}`
    setOrderPlaced({
      orderId,
      total: grandTotal,
      mode: deliveryType,
      name: customer.name,
    })
    clearCart()
    setCustomer({ name: '', phone: '', address: '' })
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/55 backdrop-blur-xs"
      onClick={closeCart}
    >
      <aside
        className="relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl border-l border-emerald-100"
        onClick={(e) => e.stopPropagation()}
        aria-label="Shopping Cart"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-emerald-100 bg-gradient-to-r from-[#0A4D27] to-[#136E39] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
              <ShoppingCart className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-bold leading-tight">Your Cart</h2>
              <p className="text-[11px] text-emerald-100">
                {totalItems} {totalItems === 1 ? 'item' : 'items'} selected
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setOrderPlaced(null)
              closeCart()
            }}
            aria-label="Close cart"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-[#F6FBF8]">
          {orderPlaced ? (
            <div className="my-8 rounded-3xl border border-emerald-200 bg-white p-7 text-center space-y-3 shadow-sm">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#16A34A]" />
              <span className="inline-block rounded-full bg-[#EDF9F1] px-3 py-0.5 text-xs font-bold text-[#0B532A]">
                Order #{orderPlaced.orderId}
              </span>
              <h3 className="text-xl font-extrabold text-slate-900">
                Order Confirmed!
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Thank you, <strong>{orderPlaced.name}</strong>! Your{' '}
                {orderPlaced.mode === 'delivery'
                  ? 'home delivery'
                  : 'store pickup'}{' '}
                order of <strong>₹{orderPlaced.total}</strong> has been
                received. Our pharmacist will verify and call you shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderPlaced(null)
                  closeCart()
                }}
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#0B532A] px-6 py-2.5 text-xs font-semibold text-white hover:brightness-110 cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="my-12 rounded-3xl border border-emerald-100 bg-white p-8 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EDF9F1] text-[#15803D]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900">
                  Your Cart is Empty
                </h3>
                <p className="text-xs text-slate-500">
                  Add medicines, supplements, baby care, or medical devices to
                  order.
                </p>
              </div>
              <Link
                to="/products"
                onClick={closeCart}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0B532A] to-[#168C48] px-5 py-2.5 text-xs font-semibold text-white hover:brightness-110 transition-all"
              >
                Browse Products
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <>
              {/* Free Delivery Progress Banner */}
              <div className="rounded-2xl border border-emerald-200 bg-[#EDF9F1] px-4 py-2.5 text-xs font-semibold text-[#0B4F29]">
                {subtotal >= 499 ? (
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0" />
                    You unlocked FREE Home Delivery across Lucknow!
                  </span>
                ) : (
                  <span>
                    Add ₹{499 - subtotal} more for FREE Home Delivery (or
                    choose free Store Pickup).
                  </span>
                )}
              </div>

              {/* Cart Items List */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-white p-3 shadow-2xs"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 rounded-xl object-cover bg-[#EDF9F1] shrink-0 border border-emerald-50"
                    />

                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 truncate">
                        {item.name}
                      </h4>
                      {item.packInfo && (
                        <p className="text-[11px] text-slate-500">
                          {item.packInfo}
                        </p>
                      )}
                      <p className="mt-1 text-xs font-extrabold text-[#0F6934]">
                        ₹{item.price * item.quantity}{' '}
                        <span className="font-normal text-[10px] text-slate-400">
                          (₹{item.price} each)
                        </span>
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>

                      <div className="inline-flex items-center rounded-full border border-emerald-200 bg-[#F7FCF9]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="p-1.5 text-[#0B4F29] hover:bg-emerald-100 rounded-l-full cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2 text-xs font-bold text-slate-900">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label="Increase quantity"
                          className="p-1.5 text-[#0B4F29] hover:bg-emerald-100 rounded-r-full cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery Mode Toggle */}
              <div className="rounded-2xl border border-emerald-100 bg-white p-4 space-y-3">
                <p className="text-xs font-bold text-slate-800">
                  Fulfillment Option
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryType('delivery')}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-semibold transition-all cursor-pointer ${
                      deliveryType === 'delivery'
                        ? 'border-[#0B532A] bg-[#EDF9F1] text-[#0B4F29]'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Bike className="h-3.5 w-3.5" />
                    Home Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryType('pickup')}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-semibold transition-all cursor-pointer ${
                      deliveryType === 'pickup'
                        ? 'border-[#0B532A] bg-[#EDF9F1] text-[#0B4F29]'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Store className="h-3.5 w-3.5" />
                    Store Pickup
                  </button>
                </div>
              </div>

              {/* Quick Checkout Details Form */}
              <form
                id="cart-checkout-form"
                onSubmit={handleConfirmOrder}
                className="rounded-2xl border border-emerald-100 bg-white p-4 space-y-3"
              >
                <p className="text-xs font-bold text-slate-800">
                  Customer Details
                </p>

                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#15803D]" />
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name *"
                    value={customer.name}
                    onChange={(e) =>
                      setCustomer({ ...customer, name: e.target.value })
                    }
                    className="w-full rounded-xl border border-emerald-100 bg-[#F7FCF9] pl-9 pr-3 py-2 text-xs text-slate-800 focus:border-[#15803D] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#15803D]" />
                  <input
                    type="tel"
                    required
                    placeholder="Phone / WhatsApp Number *"
                    value={customer.phone}
                    onChange={(e) =>
                      setCustomer({ ...customer, phone: e.target.value })
                    }
                    className="w-full rounded-xl border border-emerald-100 bg-[#F7FCF9] pl-9 pr-3 py-2 text-xs text-slate-800 focus:border-[#15803D] focus:bg-white focus:outline-none"
                  />
                </div>

                {deliveryType === 'delivery' && (
                  <div className="relative">
                    <MapPin className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[#15803D]" />
                    <input
                      type="text"
                      required
                      placeholder="Lucknow Delivery Address *"
                      value={customer.address}
                      onChange={(e) =>
                        setCustomer({ ...customer, address: e.target.value })
                      }
                      className="w-full rounded-xl border border-emerald-100 bg-[#F7FCF9] pl-9 pr-3 py-2 text-xs text-slate-800 focus:border-[#15803D] focus:bg-white focus:outline-none"
                    />
                  </div>
                )}
              </form>
            </>
          )}
        </div>

        {/* Drawer Footer Totals & Checkout Buttons */}
        {items.length > 0 && !orderPlaced && (
          <div className="border-t border-emerald-100 bg-white p-5 space-y-3 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
            <div className="space-y-1 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal ({totalItems} items)</span>
                <span className="font-semibold text-slate-800">
                  ₹{subtotal}
                </span>
              </div>
              <div className="flex justify-between">
                <span>
                  {deliveryType === 'pickup'
                    ? 'Store Pickup'
                    : 'Delivery Charge'}
                </span>
                <span className="font-semibold text-[#15803D]">
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-emerald-100 pt-2 text-sm font-extrabold text-slate-900">
                <span>Total Payable</span>
                <span className="text-[#0B532A]">₹{grandTotal}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={buildWhatsAppOrderUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#15803D] bg-[#EDF9F1] px-3 py-2.5 text-xs font-bold text-[#0B4F29] hover:bg-emerald-100 transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#16A34A]" />
                Order on WhatsApp
              </a>

              <button
                type="submit"
                form="cart-checkout-form"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0B532A] to-[#1FA456] px-3 py-2.5 text-xs font-bold text-white shadow hover:brightness-110 transition-all cursor-pointer"
              >
                Confirm Order
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}

export default CartDrawer
