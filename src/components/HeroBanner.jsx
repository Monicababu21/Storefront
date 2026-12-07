import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatInrFromUsd } from "../utils/formatPrice";

const SLIDES = [
  {
    id: 0,
    title: "Upgrade Your Everyday Tech & Lifestyle",
    ctaText: "Shop Electronics",
    category: "electronics",
    themeClass: "hero-theme-blue",
  },
  {
    id: 1,
    title: "Fresh Styles for Every Occasion",
    ctaText: "Explore Clothing",
    category: "men's clothing",
    themeClass: "hero-theme-emerald",
  },
  {
    id: 2,
    title: "Timeless Jewelry & Statement Pieces",
    ctaText: "Browse Jewelry",
    category: "jewelery",
    themeClass: "hero-theme-indigo",
  },
];

export default function HeroBanner({
  featuredProducts = [],
  onSelectCategory,
  onBrowseAll,
}) {
  const { addToCart } = useCart();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = SLIDES[activeSlide];
  const spotlightProduct =
    featuredProducts[activeSlide % Math.max(featuredProducts.length, 1)] ||
    null;

  const handlePrimaryAction = () => {
    if (onSelectCategory) onSelectCategory(currentSlide.category);
    if (onBrowseAll) onBrowseAll();
  };

  return (
    <section className={`compact-hero ${currentSlide.themeClass}`}>
      <div className="compact-hero-inner">
        <div className="compact-hero-left">
          <h1 className="compact-hero-title">{currentSlide.title}</h1>
          <button
            type="button"
            className="btn compact-hero-btn"
            onClick={handlePrimaryAction}
          >
            {currentSlide.ctaText} →
          </button>
        </div>

        {spotlightProduct && (
          <div className="compact-hero-right">
            <div className="deal-box">
              <span className="deal-box-heading">Deal of the Day</span>
              <Link
                to={`/product/${spotlightProduct.id}`}
                className="deal-box-img"
              >
                <img
                  src={spotlightProduct.image}
                  alt={spotlightProduct.title}
                />
              </Link>
              <Link
                to={`/product/${spotlightProduct.id}`}
                className="deal-box-title"
              >
                {spotlightProduct.title}
              </Link>
              <div className="deal-box-rating">
                <span className="deal-stars">★</span>{" "}
                <strong>{spotlightProduct.rating?.rate ?? 4.5}</strong>
              </div>
              <div className="deal-box-price">
                {formatInrFromUsd(spotlightProduct.price)}
              </div>
              <button
                type="button"
                className="deal-box-btn"
                onClick={() => addToCart(spotlightProduct)}
              >
                Add to Deal
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}