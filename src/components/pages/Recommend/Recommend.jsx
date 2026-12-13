import React, { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getRecommendmovies } from "../../../redux/reducer/recommendReducer.jsx";
import {
  FocusContext,
  useFocusable,
} from "@noriginmedia/norigin-spatial-navigation";
import { sidebarDisable } from "../../../redux/reducer/landingReducer.jsx";
import Card from "../../reusable/Card/Card.jsx";
import Loader from "../../../helper/Loader.jsx";
import tag_premium from "../../../assets/images/tag_premium.svg";
import { useNavigate, useParams } from "react-router-dom";
import NoData from "../../reusable/NoData/NoData.jsx";
import Popup from "../../../helper/Popup.jsx";
import nodatafound from "../../../assets/images/nodatafound.png";
import ItemCaption from "../../reusable/ItemCaption/ItemCaption.jsx";
import RecommendItem from "./RecommendItem.jsx";
import { contentDetails } from "../../../redux/reducer/detailsReducer.jsx";
import "./Recommend.scss";

const Recommend = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { ref, focusSelf, focusKey } = useFocusable({});
  const loading = useSelector((state) => state?.recommend?.loading);
  const recommendData = useSelector((state) => state?.recommend?.data);
  const bannerData = useSelector((state) => state?.common?.banner);
  const [count, setcount] = useState(1);
  const [multiplier, setmultiplier] = useState(1);

  let { catalog_object_friendly_id, friendly_id, genres, display_title } =
    useParams();

  let dataFilter = recommendData;

  useEffect(() => {
    const data = {
      catalog_object_friendly_id: catalog_object_friendly_id,
      friendly_id: friendly_id,
      genres: genres,
    };
    dispatch(sidebarDisable());
    dispatch(getRecommendmovies(data));
  }, []);
  useEffect(() => {
    focusSelf();
  }, [recommendData]);
  const onRowFocus = useCallback(
    ({ y }) => {
      if (!!ref.current) {
        ref.current.scrollTop = y;
      }
    },
    [ref]
  );

  const updateCount = () => {
    setcount(count + 1);
    setmultiplier(multiplier + 1);
  };
  let backgroundStyle;
  let backgroundImg;

  if (Object.keys(bannerData).length > 0) {

    backgroundImg = bannerData?.thumbnails
      ? bannerData.thumbnails?.high_16_9
        ? bannerData?.thumbnails?.high_16_9.url
        : { url: "" }
      : { url: "" };
    backgroundStyle = {
      backgroundImage: `linear-gradient(90deg, rgb(24,29,37), rgba(24,29,37,0)), url('${backgroundImg}')`,
    };
  }

  // Open the item's details page (same routes as the Card component)
  const openDetails = (item) => {
    dispatch(contentDetails(item));
    const cat = item?.catalog_object?.friendly_id;
    if (item?.theme == "show") {
      const ep = item?.last_episode;
      if (ep) dispatch(contentDetails(ep));
      navigate(`/showsdetails/${item.theme}/${cat}/${item?.friendly_id}/${ep ? ep.content_id : item?.content_id}/${ep ? ep.catalog_id : item?.catalog_id}`);
    } else if (item?.theme == "show_episode" || item?.theme == "episode") {
      const showId = item?.show_object?.friendly_id || cat;
      navigate(`/showsdetails/${item.theme}/${showId}/${item?.friendly_id}/${item?.content_id}/${item?.catalog_id}`);
    } else {
      navigate(`/moviesdetails/${item?.theme}/${cat}/${item?.friendly_id}/${item?.content_id}/${item?.catalog_id}`);
    }
  };

  // Keep the focused card in view
  const onItemFocus = useCallback((layout) => {
    if (ref.current && layout?.node) {
      ref.current.scrollTop = Math.max(0, layout.node.offsetTop - ref.current.offsetTop - 90);
    }
  }, [ref]);

  const onSubmit = (confirm) => {
    navigate(-1)
  };
  // console.log("recommended",title);
  return loading == true ? (
    <Loader />
  ) : (
    <FocusContext.Provider value={focusKey}>
      {recommendData?.items?.length == 0 ? (
        < Popup
          alert="Alert"
          image={nodatafound}
          alertType="Empty Data"
          heading=""
          Description="No Data Found"
          from={"recommended"}
          onSubmit={onSubmit}
        />
      ) : (
        <div className="main-card rec-page" style={{ marginLeft: "0" }}>
          <div className="rec-heading">
            <h1>Recommended</h1>
            <p>of {display_title}</p>
          </div>
          <div className="rec-list" ref={ref}>
            {(recommendData?.items || []).map((item, i) => (
              <RecommendItem
                key={item?.content_id || i}
                item={item}
                onFocus={onItemFocus}
                onEnterPress={() => openDetails(item)}
              />
            ))}
          </div>
        </div>
      )}
    </FocusContext.Provider>
  );
};

export default Recommend;
