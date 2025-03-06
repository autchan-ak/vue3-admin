import auth from "./src/auth";

/**
 * 拥有某些权限显示(根据路由`meta`中的`auths`判断)
 * value="permission:btn:edit" | :value="['permission:btn:edit']"
 */
const Auth = auth;

export { Auth };
