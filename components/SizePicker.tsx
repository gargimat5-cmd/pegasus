"use client";

import { useState } from "react";
import styles from "./ProductPage.module.css";

type Size = {
  sku: string;
  size_label: string;
  stock_quantity: number;
  stock_status: string;
};

export default function SizePicker({ sizes }: { sizes: Size[] }) {
  const [selected, setSelected] = useState<Size | null>(null);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [message, setMessage] = useState({ text: "Choose your size", alert: false });

  function choose(size: Size) {
    setSelected(size);
    setMessage(
      size.stock_status === "low_stock"
        ? { text: `Only ${size.stock_quantity} left`, alert: true }
        : { text: size.size_label, alert: false },
    );
  }

  // Counts items on this page only. Connect your real cart here.
  function addToCart() {
    if (!selected) {
      setMessage({ text: "Choose a size first", alert: true });
      return;
    }
    const inCart = cart[selected.sku] ?? 0;
    if (inCart >= selected.stock_quantity) {
      setMessage({ text: "No more left in this size", alert: true });
      return;
    }
    setCart({ ...cart, [selected.sku]: inCart + 1 });
    setMessage({ text: `Added, ${inCart + 1} in cart`, alert: false });
  }

  return (
    <section className={styles.sizing}>
      <div className={styles.row}>
        <h2>Size</h2>
        <p className={message.alert ? styles.alert : styles.message} role="status">
          {message.text}
        </p>
      </div>
      <div className={styles.sizes} role="group" aria-label="Size, men's / women's">
        {sizes.map((size) => {
          const soldOut = size.stock_status === "sold_out";
          const low = size.stock_status === "low_stock";
          return (
            <button
              key={size.sku}
              type="button"
              className={`${styles.size} ${low ? styles.low : ""}`}
              disabled={soldOut}
              aria-pressed={selected?.sku === size.sku}
              aria-label={size.size_label + (soldOut ? ", sold out" : low ? ", low stock" : "")}
              onClick={() => choose(size)}
            >
              {/* Keep "W 5.5" together when the label wraps */}
              {size.size_label.replace(/([MW]) /g, "$1\u00a0")}
            </button>
          );
        })}
      </div>
      <button type="button" className={styles.add} onClick={addToCart}>
        Add to cart
      </button>
    </section>
  );
}
