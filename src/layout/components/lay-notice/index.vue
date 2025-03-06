<script setup lang="ts">
import { useMessage, type TabItem, activeKey, dropdownRef } from "./data";
import NoticeList from "./components/NoticeList.vue";
import BellIcon from "@iconify-icons/ep/bell";
const { init, markRead, dataList, noticesNum, animation, gotoList } =
  useMessage();

const router = useRouter();
const { t } = useI18n();

const getLabel = computed(() => (item: TabItem) => {
  if (item.list.length) return `${t(item.name)}(${item.list.length})`;
  return t(item.name);
});
onMounted(() => {
  init();
});
</script>

<template>
  <el-dropdown ref="dropdownRef" trigger="click" placement="bottom-end">
    <span
      :class="[
        'dropdown-badge',
        'navbar-bg-hover',
        'select-none',
        Number(noticesNum) !== 0 && 'mr-[10px]'
      ]"
    >
      <el-badge :value="Number(noticesNum) === 0 ? '' : noticesNum" :max="99">
        <span class="header-notice-icon">
          <IconifyIconOffline
            :icon="BellIcon"
            class="animate__animated animate__swing"
            :class="{ animate__infinite: animation }"
          />
        </span>
      </el-badge>
    </span>
    <template #dropdown>
      <el-dropdown-menu>
        <div>
          <el-tabs
            v-model="activeKey"
            :stretch="true"
            class="dropdown-tabs"
            :style="{ width: dataList.length === 0 ? '200px' : '330px' }"
          >
            <el-empty
              v-if="dataList.length === 0"
              :description="$t('status.pureNoMessage')"
              :image-size="60"
            />
            <div v-else>
              <template v-for="item in dataList" :key="item.key">
                <el-tab-pane :label="getLabel(item)" :name="item.key">
                  <el-scrollbar max-height="330px">
                    <div class="noticeList-container">
                      <NoticeList
                        :list="item.list"
                        :emptyText="item.emptyText"
                      />
                    </div>
                  </el-scrollbar>
                  <div class="border-t-[#e4e7ed] border-t-[1px]">
                    <el-link
                      v-show="item.list.length"
                      :underline="false"
                      class="m-2"
                      @click="markRead(item.list)"
                      >{{ $t("text.pureMarkRead") }}
                    </el-link>
                    <el-link
                      :underline="false"
                      class="float-right m-2"
                      @click="gotoList(router)"
                    >
                      {{ $t("text.pureMore") }}
                    </el-link>
                  </div>
                </el-tab-pane>
              </template>
            </div>
          </el-tabs>
        </div>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<style lang="scss" scoped>
.dropdown-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 48px;
  cursor: pointer;

  .header-notice-icon {
    font-size: 18px;
  }
}

.dropdown-tabs {
  .noticeList-container {
    padding: 15px 24px 0;
  }

  :deep(.el-tabs__header) {
    margin: 0;
  }

  :deep(.el-tabs__nav-wrap)::after {
    height: 1px;
  }

  :deep(.el-tabs__nav-wrap) {
    padding: 0 36px;
  }
}
</style>
