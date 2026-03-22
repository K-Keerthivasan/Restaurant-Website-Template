"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingCart, Plus, Minus, Trash2, X, CreditCard } from "lucide-react";
import { FadeIn } from "@/components/restaurant/fade-in";
import { PublicLayout } from "@/components/restaurant/public-layout";
import { SectionHeading } from "@/components/restaurant/section-heading";
import { menuItems, dietaryLabels } from "@/lib/mock-data";
import type { MenuCategory } from "@/lib/mock-data";
import { useCartStore } from "@/lib/cart-store";

const CATEGORIES: { key: MenuCategory | "all"; label: string }[] = [
  { key: "all", label: "All Items" },
  { key: "starters", label: "Starters" },
  { key: "mains", label: "Mains" },
  { key: "desserts", label: "Desserts" },
  { key: "drinks", label: "Drinks" },
];

export default function OrderPage() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | "all">("all");
  const [cartOpen, setCartOpen] = useState(false);
  const [checkingOut, setCheckingOut] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const { items, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice } =
    useCartStore();

  const displayed =
    activeCategory === "all"
      ? menuItems
      : menuItems.filter((i) => i.category === activeCategory);

  const cartQty = (id: string) => items.find((i) => i.id === id)?.quantity ?? 0;

  async function handleCheckout() {
    setCheckingOut(true);
    // In production: call /api/stripe/checkout with cart items
    // const res = await fetch("/api/stripe/checkout", { method: "POST", body: JSON.stringify(items) });
    // const { url } = await res.json();
    // window.location.href = url; // redirect to Stripe Hosted Checkout
    await new Promise((r) => setTimeout(r, 1400));
    setCheckingOut(false);
    setOrderPlaced(true);
    clearCart();
    setCartOpen(false);
  }

  return (
    <PublicLayout>
      <section className="section-pad pb-0">
        <div className="page-shell flex flex-wrap items-end justify-between gap-4">
          <FadeIn>
            <SectionHeading
              eyebrow="Order Online"
              title="Restaurant-quality food, delivered to your door."
              description="Browse the full Casa Lucia menu and checkout securely via Stripe."
            />
          </FadeIn>
          <FadeIn delay={0.1}>
            <button
              onClick={() => setCartOpen(true)}
              className="relative flex items-center gap-2 rounded-full border border-border/70 bg-surface px-5 py-2.5 text-sm font-medium transition hover:border-gold/50 hover:bg-surface-strong"
            >
              <ShoppingCart className="h-4 w-4" />
              Cart
              {totalItems() > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold text-xs font-bold text-wine">
                  {totalItems()}
                </span>
              )}
            </button>
          </FadeIn>
        </div>
      </section>

      {orderPlaced && (
        <div className="page-shell mt-8">
          <div className="rounded-2xl bg-emerald-50 px-6 py-5 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
            <p className="font-semibold">Order placed successfully!</p>
            <p className="mt-1 text-sm">
              A confirmation email has been sent. Your order is now in our kitchen queue.
            </p>
          </div>
        </div>
      )}

      {/* Category filter */}
      <section className="section-pad">
        <div className="page-shell">
          <FadeIn>
            <div className="mb-8 flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`rounded-full px-5 py-2 text-sm font-medium uppercase tracking-[0.14em] transition ${
                    activeCategory === cat.key
                      ? "bg-foreground text-background"
                      : "border border-border/70 bg-surface text-muted-foreground hover:border-gold/50 hover:text-foreground"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </FadeIn>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {displayed.map((item, i) => {
              const qty = cartQty(item.id);
              return (
                <FadeIn key={item.id} delay={0.05 * i}>
                  <div className="paper-panel overflow-hidden flex flex-col">
                    <div className="relative h-52">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      />
                      <div className="absolute right-3 top-3 flex gap-1">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-[rgb(0_0_0_/_0.55)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-ivory backdrop-blur"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-xl font-semibold leading-snug">{item.name}</h3>
                          <span className="shrink-0 text-lg font-semibold text-gold">
                            {item.price}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {item.description}
                        </p>
                        <p className="mt-2 text-xs text-muted-foreground/70">
                          {item.tags.map((t) => dietaryLabels[t]).join(" · ")}
                        </p>
                      </div>
                      <div className="mt-5">
                        {qty === 0 ? (
                          <button
                            onClick={() => addItem(item)}
                            className="flex w-full items-center justify-center gap-2 rounded-full border border-border/70 bg-surface py-2.5 text-sm font-medium transition hover:border-gold/50 hover:bg-surface-strong"
                          >
                            <Plus className="h-4 w-4" />
                            Add to Cart
                          </button>
                        ) : (
                          <div className="flex items-center justify-between rounded-full border border-gold/40 bg-gold/8 px-1 py-1">
                            <button
                              onClick={() => updateQuantity(item.id, qty - 1)}
                              className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-gold/20"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="text-sm font-semibold">{qty}</span>
                            <button
                              onClick={() => addItem(item)}
                              className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-gold/20"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cart drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex">
          <button
            className="flex-1 bg-[rgb(0_0_0_/_0.4)] backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
          />
          <div className="flex w-full max-w-md flex-col overflow-y-auto bg-background shadow-[0_0_80px_-20px_rgba(61,12,17,0.55)]">
            {/* Drawer header */}
            <div className="flex items-center justify-between border-b border-border/60 px-6 py-5">
              <div>
                <p className="gold-script text-lg">Your Order</p>
                <h2 className="text-2xl font-semibold">Cart</h2>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border/60 transition hover:bg-surface-strong"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center py-16 text-center">
                  <ShoppingCart className="h-10 w-10 text-muted-foreground/40" />
                  <p className="mt-4 text-muted-foreground">Your cart is empty.</p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="mt-4 text-sm text-gold underline underline-offset-4"
                  >
                    Browse the menu
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-4 rounded-2xl border border-border/60 bg-surface p-3"
                    >
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="truncate text-sm font-semibold">{item.name}</p>
                        <p className="text-sm text-gold">
                          {item.price} × {item.quantity}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-border/60 transition hover:bg-surface-strong"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-5 text-center text-sm">{item.quantity}</span>
                        <button
                          onClick={() => addItem(item)}
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-border/60 transition hover:bg-surface-strong"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="ml-1 flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition hover:text-destructive"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Totals & checkout */}
            {items.length > 0 && (
              <div className="border-t border-border/60 px-6 py-6">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Subtotal ({totalItems()} items)</span>
                  <span>${totalPrice().toFixed(2)}</span>
                </div>
                <div className="mt-1 flex justify-between text-sm text-muted-foreground">
                  <span>Estimated tax (13%)</span>
                  <span>${(totalPrice() * 0.13).toFixed(2)}</span>
                </div>
                <div className="mt-3 flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span>${(totalPrice() * 1.13).toFixed(2)}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  disabled={checkingOut}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-foreground py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-background transition hover:opacity-85 disabled:opacity-60"
                >
                  <CreditCard className="h-4 w-4" />
                  {checkingOut ? "Redirecting to Stripe…" : "Checkout with Stripe"}
                </button>
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  Secure payment powered by Stripe. Your card details are never stored.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </PublicLayout>
  );
}
