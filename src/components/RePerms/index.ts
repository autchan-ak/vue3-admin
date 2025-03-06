import perms from "./src/perms";
/**
 * 拥有某些权限显示（根据登录接口返回的`permissions`字段进行判断）
 * value="permission:btn:edit" | :value="['permission:btn:edit']"
 */
const Perms = perms;

export { Perms };
