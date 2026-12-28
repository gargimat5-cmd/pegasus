import stock from "@/data/pegasus-43.json";
import PhotoStrip from "./PhotoStrip";
import SizePicker from "./SizePicker";
import styles from "./ProductPage.module.css";

const sizes = [...stock].sort((a, b) => a.display_order - b.display_order);
const product = sizes[0];
const price = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: Number.isInteger(product.price) ? 0 : 2,
}).format(product.price);

// Sample reviews: replace with real ones before launch.
const reviews = [
  {
    stars: 5,
    title: "My new daily pair",
    text: "Comfortable from the first run. I wear them for short loops in the week and a longer one on Sunday.",
    name: "Aanya",
  },
  {
    stars: 4,
    title: "Good fit, order early",
    text: "True to size for me. My usual size was nearly gone, so I would not wait too long.",
    name: "Rohan",
  },
  {
    stars: 5,
    title: "The volt looks great",
    text: "Simple black shoe with just enough colour. I end up wearing them off the road too.",
    name: "Meera",
  },
];

export default function ProductPage() {
  return (
    <main>
      {/* Photos and price together fill the top half of the screen */}
      <div className={styles.hero}>
        <PhotoStrip />
        <div className={styles.info}>
          <div className={styles.row}>
            <h1>{product.product_name}</h1>
            <p className={styles.price} data-testid="price">{price}</p>
          </div>
          <p className={styles.colorway}>{product.colorway}</p>
        </div>
      </div>

      <SizePicker sizes={sizes} />

      <section className={styles.copy}>
        <h2>The one you reach for every day</h2>
        <div>
          <p>
            Easy miles, long miles, late-for-the-bus miles. The Pegasus 43 is a
            road running shoe made for the runs that fill your week.
          </p>
          <p>
            This pair keeps it simple: a black upper, a clean white sole and a
            flash of volt that shows up when you do.
          </p>
          <p className={styles.style}>Style {product.style_code}</p>
        </div>
      </section>

      <section className={styles.reviews}>
        <h2>Reviews</h2>
        <p className={styles.sample}>Sample reviews, to be replaced with real ones</p>
        <div className={styles.reviewList}>
          {reviews.map((review) => (
            <article key={review.name}>
              <span
                className={styles.stars}
                role="img"
                aria-label={`${review.stars} out of 5 stars`}
              >
                {"★".repeat(review.stars) + "☆".repeat(5 - review.stars)}
              </span>
              <h3>{review.title}</h3>
              <p>{review.text}</p>
              <p className={styles.name}>{review.name}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
