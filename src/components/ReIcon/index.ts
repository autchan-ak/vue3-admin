import iconifyIconOffline from "./src/iconifyIconOffline";
import iconifyIconOnline from "./src/iconifyIconOnline";
import iconSelect from "./src/Select.vue";
import fontIcon from "./src/iconfont";
import hot from "@/assets/svg/hot.svg?component";
import back from "@/assets/svg/back.svg?component";

/** 本地图标组件 */
const IconifyIconOffline = iconifyIconOffline;
/** 在线图标组件 */
const IconifyIconOnline = iconifyIconOnline;
/** `IconSelect`图标选择器组件 */
const IconSelect = iconSelect;
/** `iconfont`组件 */
const FontIcon = fontIcon;
/** svg 图标组件 */
const SvgIcon = {
  hot,
  back
};
export { IconifyIconOffline, IconifyIconOnline, IconSelect, FontIcon, SvgIcon };
