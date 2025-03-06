import { $t } from "@/plugins/i18n";
export default {
  path: "/user-info",
  name: "UserInfo",
  component: () => import("@/views/_necessary/user/index.vue"),
  meta: {
    showLink: false,
    icon: "ri:user-search-line",
    title: $t("menus.pureCenter")
  }
} satisfies RouteConfigsTable;
