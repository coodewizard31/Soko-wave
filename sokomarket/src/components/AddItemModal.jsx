import { useState } from "react";

function AddItemModal({ isOpen, onClose, categories, activeIndex, onAddItem }) {
  const [selectedCatId, setSelectedCatId] = useState(null);
  const [name, setName] = useState("");
  const [note, setNote] = useState("Same-day dispatch");
  const [price, setPrice] = useState("1500");

  if (!isOpen) return null;

  const categoryId =
    selectedCatId ?? (categories[activeIndex]?.id || categories[0]?.id);

  function handleClose() {
    setSelectedCatId(null);
    onClose();
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    onAddItem({
      categoryId: Number(categoryId),
      name: name.trim(),
      note: note.trim() || "In stock",
      price: Math.max(50, Math.round(parseFloat(price) || 1000)),
    });
    setName("");
    setNote("Same-day dispatch");
    setPrice("1500");
    setSelectedCatId(null);
    onClose();
  }

  return (
    <div
      className="modal-backdrop"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Add item to category"
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <h2>Add Item</h2>
            <p className="drawer-sub">List a new product into any SokoMart aisle</p>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={handleClose}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <label className="field-group">
            <span className="field-label">Category</span>
            <select
              className="field-select"
              value={categoryId}
              onChange={(e) => setSelectedCatId(Number(e.target.value))}
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>

          <label className="field-group">
            <span className="field-label">Item Name *</span>
            <input
              type="text"
              required
              placeholder="e.g. Solar Power Bank 20,000mAh"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <div className="form-row-2">
            <label className="field-group">
              <span className="field-label">Status Note</span>
              <input
                type="text"
                placeholder="Same-day dispatch"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </label>

            <label className="field-group">
              <span className="field-label">Price (KSh)</span>
              <input
                type="number"
                step="50"
                min="50"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </label>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={handleClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Add Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddItemModal;
