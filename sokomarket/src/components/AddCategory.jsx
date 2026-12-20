import { useState } from "react";
import { CategoryIcon } from "./Icons";

const ICON_PRESETS = [
  "package",
  "leaf",
  "sparkles",
  "book",
  "tag",
  "shirt",
  "wrench",
  "home",
];

function AddCategory({ isOpen, onClose, onAddCategory }) {
  const [name, setName] = useState("");
  const [iconKey, setIconKey] = useState("package");
  const [tagline, setTagline] = useState("");
  const [itemName, setItemName] = useState("");
  const [itemPrice, setItemPrice] = useState("1000");

  if (!isOpen) return null;

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;

    const parsedPrice = Math.max(50, Math.round(parseFloat(itemPrice) || 1000));
    onAddCategory({
      name: name.trim(),
      iconKey,
      tagline: tagline.trim() || "Freshly added to SokoMart.",
      firstItem: itemName.trim()
        ? {
            name: itemName.trim(),
            note: "In stock",
            price: parsedPrice,
            desc: "Newly listed item.",
          }
        : null,
    });

    setName("");
    setTagline("");
    setItemName("");
    setItemPrice("1000");
    onClose();
  }

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Add new category"
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <h2>Add Market Category</h2>
            <p className="drawer-sub">Create a new aisle on the rotating wheel</p>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="field-group">
            <span className="field-label">Vector Icon</span>
            <div className="icon-picker">
              {ICON_PRESETS.map((key) => (
                <button
                  key={key}
                  type="button"
                  className={`emoji-chip ${iconKey === key ? "active" : ""}`}
                  onClick={() => setIconKey(key)}
                  aria-label={`Select ${key} icon`}
                >
                  <CategoryIcon iconKey={key} />
                </button>
              ))}
            </div>
          </div>

          <label className="field-group">
            <span className="field-label">Category Name *</span>
            <input
              type="text"
              required
              placeholder="e.g. Bakery, Pets, Music"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label className="field-group">
            <span className="field-label">Tagline</span>
            <input
              type="text"
              placeholder="e.g. Freshly baked every morning."
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
            />
          </label>

          <div className="form-row-2">
            <label className="field-group">
              <span className="field-label">Starter Item (optional)</span>
              <input
                type="text"
                placeholder="e.g. Sourdough Loaf"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
              />
            </label>

            <label className="field-group">
              <span className="field-label">Price (KSh)</span>
              <input
                type="number"
                step="50"
                min="50"
                value={itemPrice}
                onChange={(e) => setItemPrice(e.target.value)}
              />
            </label>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Add to Wheel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddCategory;
