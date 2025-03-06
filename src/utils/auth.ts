import Cookies from "js-cookie";
import { useUserStoreHook } from "@/store/modules/user";
import { storageLocal, isString, isIncludeAllChildren } from "@pureadmin/utils";
import type { LoginTokenResult } from "@/store/utils";
import FingerprintJS from "@fingerprintjs/fingerprintjs";

export const userKey = "user-info";
export const TokenKey = "authorized-token";
/**
 * 通过`multiple-tabs`是否在`cookie`中，判断用户是否已经登录系统，
 * 从而支持多标签页打开已经登录的系统后无需再登录。
 * 浏览器完全关闭后`multiple-tabs`将自动从`cookie`中销毁，
 * 再次打开浏览器需要重新登录系统
 * */
export const multipleTabsKey = "multiple-tabs";

/** 获取`token` */
export function getToken(): LoginTokenResult {
  // 此处与`TokenKey`相同，此写法解决初始化时`Cookies`中不存在`TokenKey`报错
  return Cookies.get(TokenKey)
    ? JSON.parse(Cookies.get(TokenKey))
    : storageLocal().getItem(userKey);
}

/**
 * @description 设置`token`以及一些必要信息并采用无感刷新`token`方案
 * 无感刷新：后端返回`accessToken`（访问接口使用的`token`）、`refreshToken`（用于调用刷新`accessToken`的接口时所需的`token`，`refreshToken`的过期时间（比如30天）应大于`accessToken`的过期时间（比如2小时））、`expires`（`accessToken`的过期时间）
 * 将`accessToken`、`expires`、`refreshToken`这三条信息放在key值为authorized-token的cookie里（过期自动销毁）
 * 将`avatar`、`userName`、`nickName`、`roles`、`permissions`、`refreshToken`、`expires`这七条信息放在key值为`user-info`的localStorage里（利用`multipleTabsKey`当浏览器完全关闭后自动销毁）
 */
export function setToken(data: LoginTokenResult) {
  const { accessToken, refreshToken, expires, connectSid } = data;
  const { isRemembered, loginDay } = useUserStoreHook();
  const cookieString = JSON.stringify({
    accessToken,
    expires,
    refreshToken,
    connectSid
  });

  if (expires > 0) {
    Cookies.set(TokenKey, cookieString, {
      expires: (expires - Date.now()) / 86400000
    });
  } else {
    Cookies.set(TokenKey, cookieString);
  }
  Cookies.set(
    multipleTabsKey,
    "true",
    isRemembered ? { expires: loginDay } : {}
  );

  function setUserKey({ avatar, userName, nickName, roles, permissions }) {
    useUserStoreHook().SET_AVATAR(avatar);
    useUserStoreHook().SET_USERNAME(userName);
    useUserStoreHook().SET_NICKNAME(nickName);
    useUserStoreHook().SET_ROLES(roles);
    useUserStoreHook().SET_PERMS(permissions);
    storageLocal().setItem(userKey, {
      refreshToken,
      connectSid,
      expires,
      avatar,
      userName,
      nickName,
      roles,
      permissions
    });
  }

  if (data.userName && data.roles) {
    const { userName, roles } = data;
    setUserKey({
      avatar: data?.avatar ?? "",
      userName,
      nickName: data?.nickName ?? "",
      roles,
      permissions: data?.permissions ?? []
    });
  } else {
    const avatar =
      storageLocal().getItem<LoginTokenResult>(userKey)?.avatar ?? "";
    const userName =
      storageLocal().getItem<LoginTokenResult>(userKey)?.userName ?? "";
    const nickName =
      storageLocal().getItem<LoginTokenResult>(userKey)?.nickName ?? "";
    const roles =
      storageLocal().getItem<LoginTokenResult>(userKey)?.roles ?? [];
    const permissions =
      storageLocal().getItem<LoginTokenResult>(userKey)?.permissions ?? [];
    setUserKey({
      avatar,
      userName,
      nickName,
      roles,
      permissions
    });
  }
}

/** 删除`token`以及key值为`user-info`的localStorage信息 */
export function removeToken() {
  Cookies.remove(TokenKey);
  Cookies.remove(multipleTabsKey);
  storageLocal().removeItem(userKey);
}

/** 格式化token（jwt格式） */
export const formatToken = (token: string): string => {
  return "Bearer " + token;
};
export const getVisitorId = (): Promise<string> => {
  return new Promise(resolve => {
    FingerprintJS.load().then(fp => {
      fp.get().then(result => {
        resolve(result.visitorId);
      });
    });
  });
};
/** 判断是否登录 */
export function isLogin(): boolean {
  const token = Cookies.get(multipleTabsKey);
  return token ? true : false;
}
/** 是否有按钮级别的权限（根据登录接口返回的`permissions`字段进行判断）*/
export const hasPerms = (value: string | Array<string>): boolean => {
  if (!value) return false;
  const allPerms = "*:*:*";
  const { permissions } = useUserStoreHook();
  if (!permissions) return false;
  if (permissions.length === 1 && permissions[0] === allPerms) return true;
  const isAuths = isString(value)
    ? permissions.includes(value)
    : isIncludeAllChildren(value, permissions);
  return isAuths ? true : false;
};
