import { useMemo, useState } from "react";
import { Lock, Sparkles, Trash2 } from "lucide-react";
import { CategoryIcon } from "./Icons";

function getBadgeVariant(note = "") {
  const lower = note.toLowerCase();
  if (
    lower.includes("same-day") ||
    lower.includes("farm fresh") ||
    lower.includes("verified")
  ) {
    return "badge-green";
  }
  if (lower.includes("18+") || lower.includes("book")) return "badge-amber";
  return "badge-neutral";
}

function ProductThumb({ image, iconKey, alt, className }) {
  const [failed, setFailed] = useState(false);
  if (!image || failed) {
    return (
      <div className={`${className} thumb-fallback`}>
        <CategoryIcon iconKey={iconKey} />
      </div>
    );
  }
  return (
    <img
      src={image}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

function CategoryCard({
  category,
  searchText,
  allCategories,
  cart,
  onAddToCart,
  onUpdateQty,
  onClearSearch,
  onQuickView,
  onRemoveItem,
  gemsUnlocked,
  onUnlockGems,
}) {
  const [filter, setFilter] = useState("all");
  const [sortMode, setSortMode] = useState("featured");
  const [passMethod, setPassMethod] = useState("M-Pesa");

  const isSearching = searchText.trim().length > 0;
  const isLockedGate = Boolean(
    category?.isPremiumGated && !isSearching && !gemsUnlocked
  );

  const displayedItems = useMemo(() => {
    let items = [];
    if (isSearching) {
      const q = searchText.trim().toLowerCase();
      allCategories.forEach((cat) => {
        cat.items.forEach((item) => {
          if (
            item.name.toLowerCase().includes(q) ||
            cat.name.toLowerCase().includes(q) ||
            (item.note && item.note.toLowerCase().includes(q))
          ) {
            items.push({
              ...item,
              categoryName: cat.name,
              iconKey: cat.iconKey,
            });
          }
        });
      });
    } else if (category) {
      items = category.items.map((item) => ({
        ...item,
        categoryName: category.name,
        iconKey: category.iconKey,
      }));
    }

    if (filter === "fast") {
      items = items.filter(
        (i) =>
          i.note?.toLowerCase().includes("same-day") ||
          i.note?.toLowerCase().includes("farm fresh")
      );
    } else if (filter === "under1500") {
      items = items.filter((i) => i.price <= 1500);
    }

    if (sortMode === "price-asc") {
      items = [...items].sort((a, b) => a.price - b.price);
    } else if (sortMode === "price-desc") {
      items = [...items].sort((a, b) => b.price - a.price);
    }

    return items;
  }, [isSearching, searchText, allCategories, category, filter, sortMode]);

  if (!category && !isSearching) return null;

  return (
    <section className="category-panel" aria-live="polite">
      <div className="category-header">
        <div className="category-hero">
          <div className="category-icon-lg">
            {isSearching ? (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            ) : (
              <ProductThumb
                image={category.image}
                iconKey={category.iconKey}
                alt={category.name}
                className="hero-cat-photo"
              />
            )}
          </div>
          <div>
            <div className="category-title-row">
              <h2>
                {isSearching
                  ? `Results for "${searchText.trim()}"`
                  : category.name}
              </h2>
              <span className="count-pill">
                {displayedItems.length}{" "}
                {displayedItems.length === 1 ? "item" : "items"}
              </span>
            </div>
            <p className="category-tagline">
              {isSearching
                ? "Showing matching items across all SokoMart categories"
                : category.tagline}
            </p>
          </div>
        </div>

        <div className="category-controls">
          <div className="filter-pills" role="group" aria-label="Filter items">
            <button
              type="button"
              className={`filter-pill ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >
              All
            </button>
            <button
              type="button"
              className={`filter-pill ${filter === "fast" ? "active" : ""}`}
              onClick={() => setFilter("fast")}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
              >
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
              <span>Fast / Fresh</span>
            </button>
            <button
              type="button"
              className={`filter-pill ${filter === "under1500" ? "active" : ""}`}
              onClick={() => setFilter("under1500")}
            >
              Under KSh 1,500
            </button>
          </div>

          <select
            className="sort-select"
            aria-label="Sort items"
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value)}
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>

          {isSearching && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={onClearSearch}
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {displayedItems.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon-box">
            <CategoryIcon iconKey="package" />
          </div>
          <h3>No matching items found</h3>
          <p>
            Try another keyword or clear your filter to browse{" "}
            {category?.name || "all categories"}.
          </p>
          {filter !== "all" && (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setFilter("all")}
            >
              Reset filters
            </button>
          )}
        </div>
      ) : (
        <div className={isLockedGate ? "glass-gate-container" : ""}>
          <div className={`items-grid ${isLockedGate ? "blurred-ambience" : ""}`}>
            {displayedItems.map((item) => {
              const qty = cart[item.id]?.qty || 0;
              return (
                <article
                  key={item.id}
                  className="item-card"
                  onClick={() => !isLockedGate && onQuickView(item)}
                >
                  <div className="item-photo-wrap">
                    <ProductThumb
                      image={item.image}
                      iconKey={item.iconKey}
                      alt={item.name}
                      className="item-photo"
                    />
                    <span className={`item-badge floating-badge ${getBadgeVariant(item.note)}`}>
                      {item.note || "In stock"}
                    </span>
                    {onRemoveItem && !isLockedGate && (
                      <button
                        type="button"
                        className="floating-remove-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemoveItem(item);
                        }}
                        aria-label={`Remove ${item.name}`}
                        title={`Remove ${item.name}`}
                      >
                        <Trash2 size={14} strokeWidth={2.2} />
                      </button>
                    )}
                  </div>

                  <div className="item-card-body">
                    {isSearching && (
                      <span className="item-cat-tag">{item.categoryName}</span>
                    )}
                    <h3 className="item-name">{item.name}</h3>
                  </div>

                  <div
                    className="item-card-bottom"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="item-price">
                      <span className="currency">KSh</span>
                      <span className="amount">{item.price.toLocaleString()}</span>
                    </div>

                    {qty === 0 ? (
                      <button
                        type="button"
                        className="add-btn"
                        disabled={isLockedGate}
                        onClick={() => onAddToCart(item)}
                      >
                        + Add
                      </button>
                    ) : (
                      <div
                        className="qty-stepper"
                        aria-label={`Quantity for ${item.name}`}
                      >
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, qty - 1)}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span>{qty}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, qty + 1)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {isLockedGate && (
            <div className="glass-gate-overlay" role="region" aria-label="Hidden Gems Ambience Pass">
              <div className="glass-gate-card">
                <div className="glass-lock-badge">
                  <Lock size={18} />
                </div>
                <span className="glass-eyebrow">
                  <Sparkles size={12} />
                  <span>Hidden Gems · Members Ambience</span>
                </span>
                <h3>Unlock Secret Places &amp; Ambience</h3>
                <p>
                  Get full access to curated hidden lounges, forest pavilions, and private rooftop ambience previews with reservation details.
                </p>

                <div className="glass-pay-methods">
                  {["M-Pesa", "Card"].map((m) => (
                    <button
                      key={m}
                      type="button"
                      className={`glass-pay-chip ${passMethod === m ? "active" : ""}`}
                      onClick={() => setPassMethod(m)}
                    >
                      {m}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className="glass-unlock-btn"
                  onClick={() => onUnlockGems?.(passMethod)}
                >
                  Unlock Ambience Pass · KSh 500
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default CategoryCard;
