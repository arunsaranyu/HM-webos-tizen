import fallbackIcon from '../assets/images/sidebar_default.svg';
import fallbackIconFocused from '../assets/images/sidebar_default_focused.svg';
import homeIcon from '../assets/images/home_default.svg';
import homeIconFocused from '../assets/images/home_active.svg';
import musicIcon from '../assets/images/music_default.svg';
import musicIconFocused from '../assets/images/music_active.svg';
import liveIcon from '../assets/images/live.png';
import liveIconFocused from '../assets/images/live_active.png';
import infotainment from '../assets/images/infotainment_default.svg'
import infotainmentFocused from '../assets/images/infotainment_active.svg'
import movies from '../assets/images/movies_default.png'
import moviesFocused from '../assets/images/movies_active.png'
import original from '../assets/images/originals.png'
import originalFocused from '../assets/images/originals_active.png'


// Icons kept in the app, keyed by the menu's `home_link` from the catalog-tabs API.
// The backend no longer sends sidebar images, so add one entry per menu here, e.g.:
//   import homeIcon from '../assets/images/sidebar/home.svg';
//   import homeIconFocused from '../assets/images/sidebar/home_focused.svg';
//   'home-list': { normal: homeIcon, focused: homeIconFocused },
// `active` (the selected menu) is optional and defaults to `focused`.
const LOCAL_ICONS = {
  'home': { normal: homeIcon, focused: homeIconFocused },
  'movies': { normal: movies, focused: moviesFocused },
  'music': { normal: musicIcon, focused: musicIconFocused },
  'creators': { normal: infotainment, focused: infotainmentFocused },
  'hm-originals': { normal: original, focused: originalFocused },
  'live-events': { normal: liveIcon, focused: liveIconFocused }
};

export const SIDEBAR_FALLBACK_ICON = fallbackIcon;

// Order: local icon -> backend image (if it is ever sent again) -> default icon.
export const getSidebarIcons = (item) => {
  const local = LOCAL_ICONS[item?.home_link];
  if (local) {
    const focused = local.focused || local.normal;
    return { normal: local.normal, focused, active: local.active || focused };
  }
  const remote = item?.thumbnails?.l_medium?.url;
  if (remote) return { normal: remote, focused: remote, active: remote };
  return { normal: fallbackIcon, focused: fallbackIconFocused, active: fallbackIconFocused };
};
