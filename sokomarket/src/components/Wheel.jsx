import { useEffect, useRef } from "react";

// Wheel settings
const STEP_ANGLE = 35; // degrees between items
const RADIUS = 300; // size of the imaginary circle
const CENTRE_X = -150; // circle centre sits off-screen to the left
const CENTRE_Y = 250; // middle of the wheel height

function Wheel({ categories, active, setActive, onSelect }) {
  const wheelRef = useRef(null);
  const locked = useRef(false);
  const touchStartY = useRef(0);
  const total = categories.length;

  // Move to the next or previous item (wraps around)
  function rotate(direction) {
    setActive((prev) => (prev + direction + total) % total);
  }

  // Rotate with the mouse wheel
  // (added with addEventListener so we can stop the page from scrolling)
  useEffect(() => {
    const element = wheelRef.current;

    function handleWheel(e) {
      e.preventDefault();
      if (locked.current) return;
      locked.current = true;
      setTimeout(() => (locked.current = false), 300);

      rotate(e.deltaY > 0 ? 1 : -1);
    }

    element.addEventListener("wheel", handleWheel, { passive: false });
    return () => element.removeEventListener("wheel", handleWheel);
  }, [total]);

  // Rotate with touch swipe
  function handleTouchStart(e) {
    touchStartY.current = e.touches[0].clientY;
  }

  function handleTouchEnd(e) {
    const diff = touchStartY.current - e.changedTouches[0].clientY;
    if (Math.abs(diff) < 30) return; // too small, treat as a tap
    rotate(diff > 0 ? 1 : -1);
  }

  // Work out where each item sits on the circle
  function getStyle(index) {
    // shortest distance from the active item (works with wrap-around)
    const half = Math.floor(total / 2);
    const d = ((((index - active + half) % total) + total) % total) - half;

    const angle = (d * STEP_ANGLE * Math.PI) / 180;
    const x = CENTRE_X + RADIUS * Math.cos(angle);
    const y = CENTRE_Y + RADIUS * Math.sin(angle);

    return {
      isCentre: d === 0,
      style: {
        transform: `translate(${x}px, ${y}px) translateY(-50%)`,
        opacity: Math.abs(d) > 1 ? 0 : 1,
        pointerEvents: Math.abs(d) > 1 ? "none" : "auto",
      },
    };
  }

  return (
    <div
      className="wheel"
      ref={wheelRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {categories.map((cat, index) => {
        const { isCentre, style } = getStyle(index);

        return (
          <button
            key={cat.id}
            className={isCentre ? "wheel-item centre" : "wheel-item"}
            style={style}
            onClick={() => {
              setActive(index);
              onSelect(index);
            }}
          >
            <div className="circle">{cat.icon}</div>
            <span className="label">{cat.name}</span>
          </button>
        );
      })}
    </div>
  );
}

export default Wheel;