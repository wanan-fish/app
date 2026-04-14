"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const stores_user = require("../../stores/user.js");
if (!Array) {
  const _easycom_uni_list_item2 = common_vendor.resolveComponent("uni-list-item");
  const _easycom_uni_list2 = common_vendor.resolveComponent("uni-list");
  (_easycom_uni_list_item2 + _easycom_uni_list2)();
}
const _easycom_uni_list_item = () => "../../uni_modules/uni-list/components/uni-list-item/uni-list-item.js";
const _easycom_uni_list = () => "../../uni_modules/uni-list/components/uni-list/uni-list.js";
if (!Math) {
  (_easycom_uni_list_item + _easycom_uni_list)();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const userStore = stores_user.useUserStore();
    const handleHeaderClick = () => {
      if (!userStore.token) {
        common_vendor.index.navigateTo({ url: "/pages/login/index" });
      }
    };
    const handleLogout = () => {
      common_vendor.index.showModal({
        title: "提示",
        content: "确定要退出登录吗？",
        success: function(res) {
          if (res.confirm) {
            userStore.logout();
            common_vendor.index.showToast({ title: "已退出", icon: "none" });
          }
        }
      });
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_assets._imports_0,
        b: common_vendor.unref(userStore).token
      }, common_vendor.unref(userStore).token ? {
        c: common_vendor.t(common_vendor.unref(userStore).userInfo.username || "默认借阅证"),
        d: common_vendor.t(common_vendor.unref(userStore).userInfo.id || "10086")
      } : {}, {
        e: common_vendor.o(handleHeaderClick),
        f: common_vendor.t(common_vendor.unref(userStore).token ? "2" : "-"),
        g: common_vendor.t(common_vendor.unref(userStore).token ? "15" : "-"),
        h: common_vendor.t(common_vendor.unref(userStore).token ? "1" : "-"),
        i: common_vendor.p({
          title: "修改资料",
          showArrow: true
        }),
        j: common_vendor.p({
          title: "帮助中心",
          showArrow: true
        }),
        k: common_vendor.unref(userStore).token
      }, common_vendor.unref(userStore).token ? {
        l: common_vendor.o(handleLogout),
        m: common_vendor.p({
          title: "退出登录",
          showArrow: true
        })
      } : {});
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-79e6a490"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/user/index.js.map
