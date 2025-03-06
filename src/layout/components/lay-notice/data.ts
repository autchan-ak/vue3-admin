import { $t } from "@/plugins/i18n";
import { unreadMessage, readMessage } from "@/api/system";

export interface UserItem {
  id: number;
  userName: string;
  avatar?: string;
}
export interface ListItem {
  id: number;
  fromUser?: UserItem;
  toUser?: UserItem;
  title: string;
  type: string;
  content: string;
  status?: "primary" | "success" | "warning" | "info" | "danger";
  subtitle?: string;
  read: boolean;
  path?: string;
  createdAt: string;
}

export interface TabItem {
  key: string;
  name: string;
  list: ListItem[];
  emptyText: string;
}
export const keyValue = {
  "1": $t("status.pureMessageNotify"),
  "2": $t("status.pureSystemAnnouncement")
};
const dataList = ref([
  {
    key: "1",
    name: keyValue["1"],
    list: [],
    emptyText: $t("status.pureNoMessage")
  },
  {
    key: "2",
    name: keyValue["2"],
    list: [],
    emptyText: $t("status.pureNoNotify")
  }
]);
const noticesNum = computed(() => {
  let num = 0;
  dataList.value.forEach(item => {
    num += item.list?.length ?? 0;
  });
  return num;
});
const animation = ref(false);
export const activeKey = ref("1");
export const dropdownRef = ref();
export function useMessage() {
  async function init() {
    const res = await unreadMessage();
    dataList.value.forEach(item => {
      item.list = res[item.key] ?? [];
    });
  }
  async function markRead(list: ListItem[]) {
    const ids = list.map(i => i.id);
    let _list = dataList.value.filter(i => i.key == activeKey.value)[0].list;
    dataList.value.forEach(i => {
      if (i.key == activeKey.value) {
        i.list = _list.filter(i => !ids.includes(i.id));
      }
    });
    if (list.length == 1) {
      // 查看详情时关闭下拉框
      dropdownRef.value.handleClose();
    }
    readMessage(ids);
  }
  function gotoList(router) {
    router.push({
      name: "Notice",
      query: { key: activeKey.value }
    });
    dropdownRef.value.handleClose();
  }
  // 添加通知
  function addNotify(item: ListItem) {
    animation.value = true;
    dataList.value.forEach(v => {
      if (v.key == item.type) {
        v.list.unshift(item);
      }
    });
    setTimeout(() => {
      animation.value = false;
    }, 2400);
  }
  return {
    animation,
    dataList,
    noticesNum,
    init,
    gotoList,
    activeKey,
    markRead,
    addNotify
  };
}
