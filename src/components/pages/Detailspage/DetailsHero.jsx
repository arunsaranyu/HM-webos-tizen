import React, { useEffect, useRef } from "react";
import { setFocus, useFocusable } from "@noriginmedia/norigin-spatial-navigation";
import "./DetailsHero.scss";

// Shared left-column layout for the movie and show details pages:
// title (2 lines max), meta line, description (4 lines max), vertical button list.

export const DETAILS_PRIMARY_FOCUS_KEY = "DETAILS_PRIMARY";

// Order of the buttons from top to bottom (matches the design: Info, Watch Now, Add to My List, Recommended)
const BUTTON_ORDER = [
  "Info",
  "Resume",
  "Watch Now",
  "Watch Live",
  "Start Over",
  "All Episodes",
  "My List",
  "Recommended",
];
const PRIMARY_BUTTONS = ["Resume", "Watch Now", "Watch Live"];

const Icon = ({ name }) => {
  const common = {
    width: "100%",
    height: "100%",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  switch (name) {
    case "Info":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <line x1="12" y1="11" x2="12" y2="16.5" />
          <circle cx="12" cy="7.8" r="0.6" fill="currentColor" />
        </svg>
      );
    case "Watch Now":
    case "Watch Live":
    case "Resume":
      return (
        <svg {...common}>
          <path d="M7 4.5v15l12-7.5z" />
        </svg>
      );
    case "Start Over":
      return (
        <svg {...common}>
          <path d="M4 12a8 8 0 1 0 2.4-5.7" />
          <polyline points="4 4 4 8.5 8.5 8.5" />
        </svg>
      );
    case "All Episodes":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="12" rx="2" />
          <line x1="7" y1="20" x2="17" y2="20" />
        </svg>
      );
    case "My List":
      return (
        <svg {...common}>
          <rect x="3" y="3.5" width="13" height="16" rx="2" />
          <line x1="6.5" y1="8" x2="12.5" y2="8" />
          <line x1="6.5" y1="11.5" x2="10.5" y2="11.5" />
          <circle cx="17" cy="17" r="4.2" fill="#181813" />
          <line x1="17" y1="15" x2="17" y2="19" />
          <line x1="15" y1="17" x2="19" y2="17" />
        </svg>
      );
    case "My List Added":
      return (
        <svg {...common}>
          <rect x="3" y="3.5" width="13" height="16" rx="2" />
          <line x1="6.5" y1="8" x2="12.5" y2="8" />
          <line x1="6.5" y1="11.5" x2="10.5" y2="11.5" />
          <circle cx="17" cy="17" r="4.2" fill="#181813" />
          <polyline points="15 17 16.6 18.6 19.2 15.6" />
        </svg>
      );
    case "Recommended":
      return (
        <svg {...common}>
          <line x1="3" y1="6" x2="15" y2="6" />
          <line x1="3" y1="11" x2="15" y2="11" />
          <line x1="3" y1="16" x2="9" y2="16" />
          <path d="M13 14v6l5-3z" />
        </svg>
      );
    default:
      return null;
  }
};

const DetailsButton = ({ button, label, iconName, focusKey, onEnterPress }) => {
  const { ref, focused } = useFocusable({ focusKey, onEnterPress });
  return (
    <div
      ref={ref}
      className={focused ? "dh-button dh-button-focused" : "dh-button"}
      onClick={onEnterPress}
    >
      <span className="dh-button-icon">
        <Icon name={iconName} />
      </span>
      <span className="dh-button-label">{label}</span>
    </div>
  );
};

// "English | Sports | Others | 00:06:06"
const buildMeta = (item) => {
  if (!item) return "";
  const captions = item?.item_captions || item?.item_caption;
  if (typeof captions === "string" && captions.trim()) {
    return captions
      .split(/\s*[|·•]\s*/)
      .map((p) => p.trim())
      .filter(Boolean)
      .join(" | ");
  }
  if (Array.isArray(captions) && captions.length) {
    return captions.map((p) => String(p).trim()).filter(Boolean).join(" | ");
  }
  const genres = Array.isArray(item?.genres) ? item.genres : item?.genres ? [item.genres] : [];
  const parts = [
    item?.language,
    ...genres,
    item?.category,
    item?.duration_string || item?.duration,
  ];
  return parts
    .filter((p) => typeof p === "string" || typeof p === "number")
    .map((p) => String(p).trim())
    .filter((p) => p && p.toUpperCase() !== "NA")
    .join(" | ");
};

const DetailsHero = ({ item, title, buttons, myListAdded, onButtonPress }) => {
  const ordered = [...(buttons || [])]
    .filter((b) => b && BUTTON_ORDER.includes(b.name))
    .sort((a, b) => BUTTON_ORDER.indexOf(a.name) - BUTTON_ORDER.indexOf(b.name));

  const primary = ordered.find((b) => PRIMARY_BUTTONS.includes(b.name)) || ordered[0];
  const initialFocusDone = useRef(false);

  // Land on Watch Now / Resume when the page opens (Info sits above it, as in the design)
  useEffect(() => {
    if (!initialFocusDone.current && primary) {
      initialFocusDone.current = true;
      const t = setTimeout(() => setFocus(DETAILS_PRIMARY_FOCUS_KEY), 0);
      return () => clearTimeout(t);
    }
  }, [primary?.name]);

  const labelFor = (b) => {
    if (b.name === "My List") return myListAdded ? "Remove from My List" : "Add to My List";
    return b.name;
  };
  const iconFor = (b) => (b.name === "My List" && myListAdded ? "My List Added" : b.name);

  const meta = buildMeta(item);

  return (
    <div className="dh-container">
      <h1 className="dh-title">{title}</h1>
      {meta ? <div className="dh-meta">{meta}</div> : null}
      {item?.short_description ? (
        <div className="dh-description">{item.short_description}</div>
      ) : null}
      <div className="dh-buttons">
        {ordered.map((b) => (
          <DetailsButton
            key={b.name}
            button={b}
            label={labelFor(b)}
            iconName={iconFor(b)}
            focusKey={b === primary ? DETAILS_PRIMARY_FOCUS_KEY : `DETAILS_BTN_${b.name.replace(/\s+/g, "_").toUpperCase()}`}
            onEnterPress={() => onButtonPress(b)}
          />
        ))}
      </div>
    </div>
  );
};

export default DetailsHero;
