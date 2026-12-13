import React from "react";
import { useFocusable } from "@noriginmedia/norigin-spatial-navigation";

// "Khasi | Drama | Short_films" from the item's captions
const captionText = (item) => {
  const raw = item?.item_captions || item?.item_caption || item?.last_episode?.item_captions || "";
  const parts = Array.isArray(raw)
    ? raw
    : String(raw).split(/\s*[\.·•\|]\s*|\s*,\s*/);
  return parts.map((p) => String(p).trim()).filter(Boolean).join(" | ");
};

const thumbnailOf = (item) =>
  item?.thumbnails?.medium_16_9?.url || item?.thumbnails?.high_16_9?.url || item?.thumbnails?.large_16_9?.url || "";

// One row of the Recommended list: thumbnail, title, captions, description
const RecommendItem = ({ item, onEnterPress, onFocus }) => {
  const { ref, focused } = useFocusable({ onEnterPress, onFocus });
  return (
    <div ref={ref} className={focused ? "rec-item rec-item-focused" : "rec-item"} onClick={onEnterPress}>
      <img className="rec-thumb" src={thumbnailOf(item)} alt="" />
      <div className="rec-text">
        <h3 className="rec-title">{item?.display_title || item?.title}</h3>
        <p className="rec-meta">{captionText(item)}</p>
        <p className="rec-desc">{item?.short_description || item?.description}</p>
      </div>
    </div>
  );
};

export default RecommendItem;
