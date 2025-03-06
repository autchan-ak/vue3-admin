<script setup lang="ts">
import { getCode } from "@/api/user";
import { $t, transformI18n } from "@/plugins/i18n";
import { message } from "@/utils/message";
import { isEmail, isPhone } from "@pureadmin/utils";

interface FormItemProps {
  type: number;
  value?: string;
  code?: string;
}
interface FormProps {
  formInline: FormItemProps;
}
const props = withDefaults(defineProps<FormProps>(), {
  formInline: () => ({
    type: 1,
    value: "",
    code: ""
  })
});
const codeText = ref("获取验证码");
const newform = ref(props.formInline);
const _time = ref();
const _num = ref(60);
async function _getCode() {
  if (newform.value.type == 2) {
    if (!newform.value.value || !isPhone(newform.value.value))
      return message(transformI18n($t("login.purePhoneCorrectReg")), {
        type: "error"
      });
  } else {
    if (!newform.value.value || !isEmail(newform.value.value))
      return message(transformI18n($t("login.pureEmailCorrectReg")), {
        type: "error"
      });
  }
  await getCode(newform.value.type, newform.value.value);
  _time.value = setInterval(() => {
    if (!_num.value) {
      clearInterval(_time.value);
      codeText.value = "获取验证码";
      _num.value = 60;
      return;
    }
    codeText.value = `${_num.value}秒`;
    _num.value -= 1;
  }, 1000);
}
</script>

<template>
  <el-form>
    <el-form-item v-show="newform.type === 1" label="邮箱">
      <el-input v-model="newform.value" placeholder="请输入邮箱" />
    </el-form-item>
    <el-form-item v-show="newform.type === 2" label="手机号">
      <el-input v-model="newform.value" placeholder="请输入手机号" />
    </el-form-item>
    <el-form-item label="验证码">
      <el-input v-model="newform.code" placeholder="请输入验证码">
        <template #suffix>
          <el-button :disabled="_num != 60" type="primary" @click="_getCode">{{
            codeText
          }}</el-button>
        </template>
      </el-input>
    </el-form-item>
  </el-form>
</template>
