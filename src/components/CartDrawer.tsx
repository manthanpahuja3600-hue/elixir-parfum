"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, CheckCircle2, Lock } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const {
    items,
    isBagOpen,
    isCheckoutOpen,
    subtotal,
    closeBag,
    openCheckout,
    closeCheckout,
    updateQty,
    removeItem,
    clearCart,
  } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
    clearCart();
  };

  const resetCheckout = () => {
    setOrderPlaced(false);
    closeCheckout();
  };

  return (
    <>
      {/* Shopping Bag Drawer */}
      <AnimatePresence>
        {isBagOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeBag}
            className="fixed inset-0 z-[85] bg-[#050505]/72 backdrop-blur-sm"
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-md flex-col border-l border-[#f4f1ea]/12 bg-[#080809] p-7 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#f4f1ea]/10 pb-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#c9a96e]">
                    Your Selection
                  </p>
                  <h3 className="mt-1 font-serif-display text-2xl font-light text-[#f4f1ea]">
                    Shopping Bag
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeBag}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#f4f1ea]/16 text-[#f4f1ea]/80 hover:border-[#c9a96e]"
                  aria-label="Close bag"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {items.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center text-center">
                  <p className="font-serif-display text-2xl font-light text-[#f4f1ea]/70">
                    Your bag is empty.
                  </p>
                  <p className="mt-2 max-w-xs text-xs text-[#f4f1ea]/45">
                    Explore our quartet of extraits de parfum to begin your ritual.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex-1 space-y-5 overflow-y-auto py-6">
                    {items.map((item) => (
                      <div
                        key={`${item.fragrance.id}-${item.size}`}
                        className="flex items-center gap-4 border-b border-[#f4f1ea]/8 pb-5"
                      >
                        <div
                          className="flex h-20 w-16 shrink-0 items-center justify-center rounded-xl border border-[#f4f1ea]/12"
                          style={{
                            background: `linear-gradient(160deg, ${item.fragrance.liquidColor}55, #0c0c0d)`,
                          }}
                        >
                          <span className="font-serif-display text-[11px] tracking-[0.18em] text-[#f4f1ea]/90">
                            {item.fragrance.name.slice(0, 1)}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-baseline justify-between">
                            <p className="font-serif-display text-xl text-[#f4f1ea]">
                              {item.fragrance.name}
                            </p>
                            <p className="text-xs text-[#e2c896]">
                              ${item.fragrance.prices[item.size] * item.quantity}
                            </p>
                          </div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-[#a8adb5]/70">
                            {item.size} · Extrait de Parfum
                          </p>
                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center rounded-full border border-[#f4f1ea]/14 px-1">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQty(item.fragrance.id, item.size, -1)
                                }
                                className="p-1.5 text-[#f4f1ea]/70 hover:text-[#f4f1ea]"
                                aria-label="Decrease"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-6 text-center text-[11px]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQty(item.fragrance.id, item.size, 1)
                                }
                                className="p-1.5 text-[#f4f1ea]/70 hover:text-[#f4f1ea]"
                                aria-label="Increase"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                removeItem(item.fragrance.id, item.size)
                              }
                              className="text-[10px] uppercase tracking-[0.2em] text-[#f4f1ea]/45 hover:text-[#c9a96e]"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-[#f4f1ea]/10 pt-5">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[11px] uppercase tracking-[0.22em] text-[#f4f1ea]/60">
                        Subtotal
                      </span>
                      <span className="font-serif-display text-3xl text-[#f4f1ea]">
                        ${subtotal}
                      </span>
                    </div>
                    <p className="mt-1 text-[10px] text-[#f4f1ea]/45">
                      Complimentary express shipping & two discovery vials included.
                    </p>
                    <button
                      type="button"
                      onClick={openCheckout}
                      className="btn-gold mt-5 w-full rounded-full py-3.5 text-[11px] font-medium uppercase tracking-[0.24em]"
                    >
                      Proceed to Checkout
                    </button>
                  </div>
                </>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Elegant Checkout Modal */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetCheckout}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#050505]/86 p-4 backdrop-blur-xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl border border-[#f4f1ea]/14 bg-[#09090a] p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={resetCheckout}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#f4f1ea]/16 text-[#f4f1ea]/75 hover:border-[#c9a96e]"
                aria-label="Close checkout"
              >
                <X className="h-4 w-4" />
              </button>

              {orderPlaced ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#c9a96e]" />
                  <h3 className="mt-5 font-serif-display text-3xl font-light text-[#f4f1ea]">
                    Your order is reserved.
                  </h3>
                  <p className="mx-auto mt-3 max-w-sm text-xs leading-relaxed text-[#f4f1ea]/65">
                    Thank you for choosing ÉLIXIR. A confirmation and tracking
                    dossier have been dispatched to your inbox (demo checkout).
                  </p>
                  <button
                    type="button"
                    onClick={resetCheckout}
                    className="btn-gold mt-7 rounded-full px-8 py-3 text-[10px] font-medium uppercase tracking-[0.22em]"
                  >
                    Return to Atelier
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCheckoutSubmit}>
                  <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[#c9a96e]">
                    <Lock className="h-3 w-3" /> Private Checkout
                  </p>
                  <h3 className="mt-2 font-serif-display text-3xl font-light text-[#f4f1ea]">
                    Complete Your Order
                  </h3>
                  <div className="mt-6 space-y-4">
                    <input
                      required
                      type="text"
                      placeholder="Full Name"
                      className="w-full rounded-xl border border-[#f4f1ea]/14 bg-[#050505] px-4 py-3 text-xs text-[#f4f1ea] placeholder:text-[#f4f1ea]/35 focus:border-[#c9a96e] focus:outline-none"
                    />
                    <input
                      required
                      type="email"
                      placeholder="Email Address"
                      className="w-full rounded-xl border border-[#f4f1ea]/14 bg-[#050505] px-4 py-3 text-xs text-[#f4f1ea] placeholder:text-[#f4f1ea]/35 focus:border-[#c9a96e] focus:outline-none"
                    />
                    <input
                      required
                      type="text"
                      placeholder="Shipping Address"
                      className="w-full rounded-xl border border-[#f4f1ea]/14 bg-[#050505] px-4 py-3 text-xs text-[#f4f1ea] placeholder:text-[#f4f1ea]/35 focus:border-[#c9a96e] focus:outline-none"
                    />
                  </div>
                  <div className="mt-6 flex items-baseline justify-between border-t border-[#f4f1ea]/10 pt-5">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#f4f1ea]/60">
                      Total Due
                    </span>
                    <span className="font-serif-display text-3xl text-[#e2c896]">
                      ${subtotal}
                    </span>
                  </div>
                  <button
                    type="submit"
                    className="btn-gold mt-6 w-full rounded-full py-3.5 text-[11px] font-medium uppercase tracking-[0.22em]"
                  >
                    Confirm Reservation
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
