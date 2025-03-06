import { $t } from "@/plugins/i18n";
export default {
  path: "/notice",
  name: "Notice",
  component: () => import("@/views/_necessary/notice/index.vue"),
  meta: {
    showLink: false,
    title: $t("status.pureMessageInbox")
  }
} satisfies RouteConfigsTable;
