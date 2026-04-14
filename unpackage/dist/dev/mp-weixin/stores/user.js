"use strict";
const common_vendor = require("../common/vendor.js");
const useUserStore = () => {
  const token = common_vendor.ref(common_vendor.index.getStorageSync("token") || "");
  const userInfo = common_vendor.reactive(common_vendor.index.getStorageSync("userInfo") || {});
  const setToken = (newToken) => {
    token.value = newToken;
    common_vendor.index.setStorageSync("token", newToken);
  };
  const setUserInfo = (info) => {
    Object.assign(userInfo, info);
    common_vendor.index.setStorageSync("userInfo", info);
  };
  const logout = () => {
    token.value = "";
    for (let key in userInfo)
      delete userInfo[key];
    common_vendor.index.removeStorageSync("token");
    common_vendor.index.removeStorageSync("userInfo");
  };
  return { token, userInfo, setToken, setUserInfo, logout };
};
exports.useUserStore = useUserStore;
//# sourceMappingURL=../../.sourcemap/mp-weixin/stores/user.js.map
