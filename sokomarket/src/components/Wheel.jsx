import { useCallback, useEffect, useRef, useState } from "react";
import { CategoryIcon } from "./Icons";

const STEP_ANGLE = 27;
const RADIUS = 285;
const CENTRE_X = -145;
const CENTRE_Y = 260;

function PhotoOrIcon({ image, iconKey, alt }) {
  const [failedUrl, setFailedUrl] = useState(null);
  if (!image || failedUrl === image) {
    return <CategoryIcon iconKey={iconKey} />;
  }
  return (
    <img
      src={image}
      alt={alt}
      className="wheel-photo"
      loading="lazy"
      onError={() => setFailedUrl(image)}
    />
  );
}

function Wheel({
  categories,
  active,
  setActive,
  onSelect,
  autoScroll,
  setAutoScroll,
}) {
  const wheelRef = useRef(null);
  const locked = useRef(false);
  const touchStartY = useRef(0);
  const activeRef = useRef(active);
  const onSelectRef = useRef(onSelect);
  const [isPaused, setIsPaused] = useState(false);
  const total = categories.length;

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  const stepTo = useCallback(
    (direction) => {
      if (total === 0) return;
      const next = (activeRef.current + direction + total) % total;
      activeRef.current = next;
      setActive(next);
      onSelectRef.current(next);
    },
    [total, setActive]
  );

  useEffect(() => {
    if (!autoScroll || isPaused || total === 0) return;
    const timer = setInterval(() => {
      stepTo(1);
    }, 2000);
    return () => clearInterval(timer);
  }, [autoScroll, isPaused, total, stepTo]);

  useEffect(() => {
    const element = wheelRef.current;
    if (!element) return;

    function handleWheel(e) {
      e.preventDefault();
      if (locked.current) return;
      locked.current = true;
      setTimeout(() => {
        locked.current = false;
      }, 220);
      setAutoScroll(false);
      stepTo(e.deltaY > 0 ? 1 : -1);
    }

    element.addEventListener("wheel", handleWheel, { passive: false });
    return () => element.removeEventListener("wheel", handleWheel);
  }, [stepTo, setAutoScroll]);

  function handleTouchStart(e) {
    touchStartY.current = e.touches[0].clientY;
  }

  function handleTouchEnd(e) {
    const diff = touchStartY.current - e.changedTouches[0].clientY;
    if (Math.abs(diff) < 30) return;
    setAutoScroll(false);
    stepTo(diff > 0 ? 1 : -1);
  }

  function getStyle(index) {
    const half = Math.floor(total / 2);
    const d = ((((index - active + half) % total) + total) % total) - half;

    const angle = (d * STEP_ANGLE * Math.PI) / 180;
    const x = CENTRE_X + RADIUS * Math.cos(angle);
    const y = CENTRE_Y + RADIUS * Math.sin(angle);

    return {
      isCentre: d === 0,
      style: {
        transform: `translate(${x}px, ${y}px) translateY(-50%)`,
        opacity: Math.abs(d) > 2 ? 0 : Math.abs(d) === 2 ? 0.45 : 1,
        pointerEvents: Math.abs(d) > 2 ? "none" : "auto",
      },
    };
  }

  return (
    <div className="wheel-container">
      <div className="wheel-topbar">
        <span className="wheel-eyebrow">Shop by Aisle</span>
        <div className="wheel-controls-group">
          <button
            type="button"
            className={`autoscroll-pill ${autoScroll ? "active" : ""}`}
            onClick={() => setAutoScroll((v) => !v)}
          >
            {autoScroll ? (
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16" />
                <rect x="14" y="4" width="4" height="16" />
              </svg>
            ) : (
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="6 3 20 12 6 21 6 3" />
              </svg>
            )}
            <span>{autoScroll ? (isPaused ? "Paused" : "Auto") : "Manual"}</span>
          </button>

          <button
            type="button"
            className="wheel-step-btn"
            onClick={() => {
              setAutoScroll(false);
              stepTo(-1);
            }}
            aria-label="Previous category"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="m18 15-6-6-6 6" />
            </svg>
          </button>
          <button
            type="button"
            className="wheel-step-btn"
            onClick={() => {
              setAutoScroll(false);
              stepTo(1);
            }}
            aria-label="Next category"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Desktop Circular Wheel */}
      <div
        className="wheel"
        ref={wheelRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setAutoScroll(false);
            stepTo(1);
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setAutoScroll(false);
            stepTo(-1);
          }
        }}
        aria-label="Rotating category wheel"
      >
        <svg
          className="wheel-ring-svg"
          viewBox="0 0 620 620"
          fill="none"
          style={{
            transform: `translate(-50%, -50%) rotate(${-active * STEP_ANGLE}deg)`,
          }}
          aria-hidden="true"
        >
          <circle
            cx="310"
            cy="310"
            r="300"
            stroke="var(--border)"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
          <circle
            cx="310"
            cy="310"
            r="258"
            stroke="var(--border)"
            strokeWidth="1"
            opacity="0.45"
          />
        </svg>

        {categories.map((cat, index) => {
          const { isCentre, style } = getStyle(index);

          return (
            <button
              key={cat.id}
              type="button"
              className={isCentre ? "wheel-item centre" : "wheel-item"}
              style={style}
              onClick={() => {
                setAutoScroll(false);
                setActive(index);
                onSelect(index);
              }}
            >
              <div className="circle">
                <PhotoOrIcon
                  image={cat.image}
                  iconKey={cat.iconKey}
                  alt={cat.name}
                />
              </div>
              <div className="wheel-meta">
                <span className="label">{cat.name}</span>
                <span className="wheel-count">{cat.items.length} items</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Mobile Horizontal Strip */}
      <div className="mobile-cat-strip" role="tablist" aria-label="Categories">
        {categories.map((cat, index) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={active === index}
            className={`mobile-cat-pill ${active === index ? "active" : ""}`}
            onClick={() => {
              setAutoScroll(false);
              setActive(index);
              onSelect(index);
            }}
          >
            <span className="mobile-pill-thumb">
              <PhotoOrIcon
                image={cat.image}
                iconKey={cat.iconKey}
                alt={cat.name}
              />
            </span>
            <span>{cat.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default Wheel;
