"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ProductPage.module.css";

type Size = {
  sku: string;
  size_label: string;
  stock_quantity: number;
  stock_status: string;
};

export default function SizePicker({ sizes }: { sizes: Size[] }) {
  const form = useRef<HTMLFormElement>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [message, setMessage] = useState({ text: "Choose your size", alert: false });

  function choose(sku: string) {
    const size = sizes.find((item) => item.sku === sku);
    if (!size) return;
    setSelected(sku);
    setMessage(
      size.stock_status === "low_stock"
        ? { text: `Only ${size.stock_quantity} left`, alert: true }
        : { text: size.size_label, alert: false },
    );
  }

  // The sizes are native radio buttons, so they can be picked before this
  // script loads. Catch up with a size that was picked early.
  useEffect(() => {
    const early = form.current && new FormData(form.current).get("size");
    if (early) choose(String(early));
  }, []);

  // Used as a form action so React replays a tap made before the script loads.
  // Counts items on this page only. Connect your real cart here.
  function addToCart(data: FormData) {
    const size = sizes.find((item) => item.sku === data.get("size"));
    if (!size) {
      setMessage({ text: "Choose a size first", alert: true });
      return;
    }
    setSelected(size.sku);
    const inCart = cart[size.sku] ?? 0;
    if (inCart >= size.stock_quantity) {
      setMessage({ text: "No more left in this size", alert: true });
      return;
    }
    setCart({ ...cart, [size.sku]: inCart + 1 });
    setMessage({ text: `Added, ${inCart + 1} in cart`, alert: false });
  }

  return (
    <form ref={form} action={addToCart} className={styles.sizing}>
      <div className={styles.row}>
        <h2>Size</h2>
        <p className={message.alert ? styles.alert : styles.message} role="status">
          {message.text}
        </p>
      </div>
      <div
        className={styles.sizes}
        role="radiogroup"
        aria-label="Size, men's / women's"
        data-testid="size-grid"
      >
        {sizes.map((size) => {
          const soldOut = size.stock_status === "sold_out";
          const low = size.stock_status === "low_stock";
          return (
            <label
              key={size.sku}
              className={styles.size}
              data-testid={soldOut ? "size-button-sold-out" : "size-button"}
            >
              <input
                type="radio"
                name="size"
                value={size.sku}
                disabled={soldOut}
                // The form resets after each add; this keeps the chosen size.
                defaultChecked={selected === size.sku}
                aria-label={size.size_label + (soldOut ? ", sold out" : low ? ", low stock" : "")}
                onChange={() => choose(size.sku)}
              />
              <span className={`${styles.face} ${low ? styles.low : ""}`}>
                {/* Keep "W 5.5" together when the label wraps */}
                {size.size_label.replace(/([MW]) /g, "$1\u00a0")}
              </span>
            </label>
          );
        })}
      </div>
      <button type="submit" className={styles.add}>
        Add to cart
      </button>
    </form>
  );
}
