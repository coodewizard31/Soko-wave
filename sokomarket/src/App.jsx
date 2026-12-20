import { useEffect, useMemo, useRef, useState } from "react";
import { categories as initialCategories } from "./data";
import Logo from "./components/Logo";
import SearchBar from "./components/SearchBar";
import TutorialVideo from "./components/TutorialVideo";
import Wheel from "./components/Wheel";
import CategoryCard from "./components/CategoryCard";
import Checkout from "./components/Checkout";
import AddCategory from "./components/AddCategory";
import AddItemModal from "./components/AddItemModal";
import { CategoryIcon } from "./components/Icons";
import "./App.css";

function App() {
  const [categories, setCategories] = useState(initialCategories);
  const [searchText, setSearchText] = useState("");
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState(0);
  const [autoScroll, setAutoScroll] = useState(true);
  const [cart, setCart] = useState({});
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false);
  const [isAddItemOpen, setIsAddItemOpen] = useState(false);
  const [quickViewItem, setQuickViewItem] = useState(null);
  const [gemsUnlocked, setGemsUnlocked] = useState(false);
  const [toasts, setToasts] = useState([]);
  const searchInputRef = useRef(null);

  const [theme, setTheme] = useState("espresso");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    function handleKey(e) {
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === "Escape") {
        setQuickViewItem(null);
        setIsCheckoutOpen(false);
        setIsAddCategoryOpen(false);
        setIsAddItemOpen(false);
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  function showToast(message) {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2600);
  }

  const cartItems = useMemo(() => Object.values(cart), [cart]);
  const totalCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems]
  );
  const totalPrice = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cartItems]
  );

  function handleAddToCart(item) {
    setCart((prev) => {
      const existing = prev[item.id];
      if (!existing) showToast(`Added ${item.name} to bag`);
      return {
        ...prev,
        [item.id]: {
          ...item,
          qty: existing ? existing.qty + 1 : 1,
        },
      };
    });
  }

  function handleUpdateQty(itemId, nextQty) {
    setCart((prev) => {
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return {
        ...prev,
        [itemId]: {
          ...prev[itemId],
          qty: nextQty,
        },
      };
    });
  }

  function handleAddCategory({ name, iconKey, tagline, firstItem }) {
    const newCatId = Date.now();
    const newCategory = {
      id: newCatId,
      name,
      iconKey,
      tagline,
      items: firstItem ? [{ id: newCatId + 1, ...firstItem }] : [],
    };
    setCategories((prev) => {
      const next = [...prev, newCategory];
      setActive(next.length - 1);
      setSelected(next.length - 1);
      return next;
    });
    setAutoScroll(false);
    setSearchText("");
    showToast(`Created category "${name}"`);
  }

  function handleAddItem({ categoryId, name, note, price }) {
    const newItemId = Date.now();
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === categoryId
          ? {
              ...cat,
              items: [
                ...cat.items,
                {
                  id: newItemId,
                  name,
                  note,
                  price,
                  desc: "Added by seller to SokoMart.",
                },
              ],
            }
          : cat
      )
    );
    const targetIdx = categories.findIndex((c) => c.id === categoryId);
    if (targetIdx !== -1) {
      setActive(targetIdx);
      setSelected(targetIdx);
      showToast(`Added "${name}" to ${categories[targetIdx].name}`);
    }
    setAutoScroll(false);
  }

  function handleRemoveCatalogItem(item) {
    setCategories((prev) =>
      prev.map((cat) => ({
        ...cat,
        items: cat.items.filter((i) => i.id !== item.id),
      }))
    );
    setCart((prev) => {
      if (!prev[item.id]) return prev;
      const copy = { ...prev };
      delete copy[item.id];
      return copy;
    });
    if (quickViewItem?.id === item.id) {
      setQuickViewItem(null);
    }
    showToast(`Removed "${item.name}"`);
  }

  return (
    <div className="app-shell">
      <header className="navbar">
        <div className="navbar-inner">
          <button
            type="button"
            className="brand-home-btn"
            onClick={() => {
              setActive(0);
              setSelected(0);
              setSearchText("");
            }}
            aria-label="SokoMart Home"
          >
            <Logo />
          </button>

          <div className="navbar-search">
            <SearchBar
              ref={searchInputRef}
              value={searchText}
              onChange={setSearchText}
            />
          </div>

          <div className="navbar-actions">
            <button
              type="button"
              className="nav-btn-ghost"
              onClick={() => setTheme((t) => (t === "espresso" ? "dark" : "espresso"))}
              aria-label="Toggle Espresso Brown / Midnight theme"
              title="Switch between Espresso Brown and Midnight Navy"
            >
              {theme === "espresso" ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
                  <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
                  <line x1="6" x2="6" y1="2" y2="4" />
                  <line x1="10" x2="10" y1="2" y2="4" />
                  <line x1="14" x2="14" y1="2" y2="4" />
                </svg>
              )}
            </button>

            <button
              type="button"
              className="nav-btn-secondary"
              onClick={() => setIsAddItemOpen(true)}
            >
              Sell Item
            </button>

            <button
              type="button"
              className="nav-btn-secondary"
              onClick={() => setIsAddCategoryOpen(true)}
            >
              New Aisle
            </button>

            <button
              type="button"
              className="bag-btn"
              onClick={() => setIsCheckoutOpen(true)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span>Bag</span>
              {totalCount > 0 && (
                <span className="bag-badge">
                  {totalCount} · KSh {Math.round(totalPrice).toLocaleString()}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="main-container">
        <TutorialVideo />

        <div className="layout">
          <div className="left-column">
            <Wheel
              categories={categories}
              active={active}
              setActive={setActive}
              onSelect={(idx) => {
                setSelected(idx);
                if (searchText) setSearchText("");
              }}
              autoScroll={autoScroll}
              setAutoScroll={setAutoScroll}
            />
          </div>

          <div className="right-column">
            <CategoryCard
              category={categories[selected]}
              searchText={searchText}
              allCategories={categories}
              cart={cart}
              onAddToCart={handleAddToCart}
              onUpdateQty={handleUpdateQty}
              onClearSearch={() => setSearchText("")}
              onQuickView={setQuickViewItem}
              onRemoveItem={handleRemoveCatalogItem}
              gemsUnlocked={gemsUnlocked}
              onUnlockGems={(method) => {
                setGemsUnlocked(true);
                showToast(`Hidden Gems Ambience unlocked via ${method}`);
              }}
            />
          </div>
        </div>
      </main>

      {/* Product Quick-View Modal */}
      {quickViewItem && (
        <div
          className="modal-backdrop"
          onClick={() => setQuickViewItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={quickViewItem.name}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <div className="qv-header-left">
                <div className="qv-icon-box">
                  {quickViewItem.image ? (
                    <img
                      src={quickViewItem.image}
                      alt={quickViewItem.name}
                      className="qv-thumb-img"
                    />
                  ) : (
                    <CategoryIcon iconKey={quickViewItem.iconKey} />
                  )}
                </div>
                <div>
                  <span className="item-badge badge-neutral">
                    {quickViewItem.note || "In stock"}
                  </span>
                  <h2 className="qv-title">{quickViewItem.name}</h2>
                </div>
              </div>
              <button
                type="button"
                className="icon-close-btn"
                onClick={() => setQuickViewItem(null)}
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <p className="qv-desc">
              {quickViewItem.desc ||
                "Quality-checked local product ready for rapid circular dispatch."}
            </p>

            <div className="qv-courier-bar">
              <span>Local Circular Courier</span>
              <strong className="free-text">Free over KSh 3,000 · 45 min ETA</strong>
            </div>

            <div className="qv-footer">
              <div className="item-price">
                <span className="currency">KSh</span>
                <span className="amount">{quickViewItem.price.toLocaleString()}</span>
              </div>

              <div className="qv-actions-row">
                <button
                  type="button"
                  className="btn-danger-ghost"
                  onClick={() => handleRemoveCatalogItem(quickViewItem)}
                >
                  Remove item
                </button>

                {(cart[quickViewItem.id]?.qty || 0) === 0 ? (
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => handleAddToCart(quickViewItem)}
                  >
                    + Add to Bag
                  </button>
                ) : (
                  <div className="qty-stepper">
                    <button
                      type="button"
                      onClick={() =>
                        handleUpdateQty(
                          quickViewItem.id,
                          cart[quickViewItem.id].qty - 1
                        )
                      }
                    >
                      −
                    </button>
                    <span>{cart[quickViewItem.id].qty} in bag</span>
                    <button
                      type="button"
                      onClick={() =>
                        handleUpdateQty(
                          quickViewItem.id,
                          cart[quickViewItem.id].qty + 1
                        )
                      }
                    >
                      +
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notifications */}
      <div className="toast-root" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="toast-item">
            <span className="toast-dot" />
            <span>{t.message}</span>
          </div>
        ))}
      </div>

      <Checkout
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onClearCart={() => setCart({})}
        onShowToast={showToast}
      />

      <AddCategory
        isOpen={isAddCategoryOpen}
        onClose={() => setIsAddCategoryOpen(false)}
        onAddCategory={handleAddCategory}
      />

      <AddItemModal
        isOpen={isAddItemOpen}
        onClose={() => setIsAddItemOpen(false)}
        categories={categories}
        activeIndex={selected}
        onAddItem={handleAddItem}
      />
    </div>
  );
}

export default App;
