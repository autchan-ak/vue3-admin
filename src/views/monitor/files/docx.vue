<script setup lang="ts">
import { renderAsync } from "docx-preview";

const props = defineProps({
  url: {
    type: String,
    default: ""
  }
});

const docxRef = ref<HTMLElement>();
const loading = ref(true);
const error = ref(false);

onMounted(async () => {
  try {
    const res = await fetch(props.url);
    if (!res.ok) throw new Error(`加载失败（${res.status}）`);
    const blob = await res.blob();
    if (!docxRef.value) return;
    await renderAsync(blob, docxRef.value, null, {
      className: "docx",
      inWrapper: true,
      breakPages: true,
      ignoreLastRenderedPageBreak: true,
      renderHeaders: true,
      renderFooters: true,
      renderFootnotes: true,
      renderEndnotes: true,
      useBase64URL: true
    });
  } catch (e) {
    console.error(e);
    error.value = true;
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div
    v-loading="loading"
    class="h-[74vh]"
    :element-loading-text="$t('status.pureLoad')"
  >
    <el-scrollbar class="!h-full">
      <div v-show="!error" ref="docxRef" class="docx-container" />
      <el-empty v-if="error" description="文档加载失败" />
    </el-scrollbar>
  </div>
</template>

<style lang="scss" scoped>
.docx-container {
  :deep(.docx-wrapper) {
    padding: 0;
    background: transparent;
  }

  :deep(.docx-wrapper > section.docx) {
    margin-bottom: 16px;
    box-shadow: var(--el-box-shadow-light);
  }
}
</style>
