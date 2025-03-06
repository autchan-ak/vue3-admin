import type { FormInstance, FormItemProp } from "element-plus";
import { clone } from "@pureadmin/utils";
import { ref } from "vue";

const isDisabled = ref(false);
const timer = ref(null);
const text = ref("");

/**
 * 使用验证码功能的自定义Hook。
 *
 * @returns 一个对象，包含以下属性：
 * - isDisabled: 一个响应式引用，表示验证码按钮是否禁用。
 * - timer: 一个响应式引用，表示验证码倒计时的定时器。
 * - text: 一个响应式引用，表示验证码的文本。
 * - start: 一个异步函数，用于开始验证码倒计时。参数包括表单实例formEl、表单项属性props和倒计时时长time（默认为60秒）。
 * - end: 一个函数，用于结束验证码倒计时，重置验证码按钮状态和文本。
 */
export const useVerifyCode = () => {
  const start = async (
    formEl: FormInstance | undefined,
    props: FormItemProp,
    time = 60
  ) => {
    if (!formEl) return;
    const initTime = clone(time, true);
    await formEl.validateField(props, isValid => {
      if (isValid) {
        clearInterval(timer.value);
        isDisabled.value = true;
        text.value = `${time}`;
        timer.value = setInterval(() => {
          if (time > 0) {
            time -= 1;
            text.value = `${time}`;
          } else {
            text.value = "";
            isDisabled.value = false;
            clearInterval(timer.value);
            time = initTime;
          }
        }, 1000);
      }
    });
  };

  const end = () => {
    text.value = "";
    isDisabled.value = false;
    clearInterval(timer.value);
  };

  return {
    isDisabled,
    timer,
    text,
    start,
    end
  };
};
