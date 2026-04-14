"use strict";
const common_vendor = require("../../common/vendor.js");
const stores_user = require("../../stores/user.js");
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  _easycom_uni_icons2();
}
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  _easycom_uni_icons();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const userStore = stores_user.useUserStore();
    const isLogin = common_vendor.ref(true);
    const loading = common_vendor.ref(false);
    const formData = common_vendor.reactive({
      username: "",
      password: "",
      email: ""
    });
    const toggleMode = () => {
      isLogin.value = !isLogin.value;
      formData.username = "";
      formData.password = "";
      formData.email = "";
    };
    const handleSubmit = async () => {
      if (!formData.username || !formData.password) {
        common_vendor.index.showToast({ title: "请填写完整账号和密码", icon: "none" });
        return;
      }
      if (!isLogin.value && !formData.email) {
        common_vendor.index.showToast({ title: "请填写邮箱", icon: "none" });
        return;
      }
      loading.value = true;
      try {
        if (isLogin.value) {
          const mockToken = "mock-jwt-token-123";
          userStore.setToken(mockToken);
          userStore.setUserInfo({ username: formData.username, id: 10086 });
          common_vendor.index.showToast({ title: "登录成功", icon: "success" });
          setTimeout(() => {
            common_vendor.index.navigateBack({ delta: 1, fail: () => common_vendor.index.switchTab({ url: "/pages/index/index" }) });
          }, 1e3);
        } else {
          common_vendor.index.showToast({ title: "注册成功，请登录", icon: "success" });
          toggleMode();
        }
      } catch (error) {
        common_vendor.index.showToast({ title: isLogin.value ? "登录失败" : "注册失败", icon: "none" });
      } finally {
        loading.value = false;
      }
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.t(isLogin.value ? "登录借阅系统" : "注册新账号"),
        b: common_vendor.t(isLogin.value ? "欢迎回来，请登录您的账号" : "填写以下信息以完成注册"),
        c: common_vendor.p({
          type: "person",
          size: "20",
          color: "#999"
        }),
        d: formData.username,
        e: common_vendor.o(($event) => formData.username = $event.detail.value),
        f: !isLogin.value
      }, !isLogin.value ? {
        g: common_vendor.p({
          type: "email",
          size: "20",
          color: "#999"
        }),
        h: formData.email,
        i: common_vendor.o(($event) => formData.email = $event.detail.value)
      } : {}, {
        j: common_vendor.p({
          type: "locked",
          size: "20",
          color: "#999"
        }),
        k: formData.password,
        l: common_vendor.o(($event) => formData.password = $event.detail.value),
        m: common_vendor.t(isLogin.value ? "登 录" : "注 册"),
        n: common_vendor.o(handleSubmit),
        o: loading.value,
        p: common_vendor.t(isLogin.value ? "还没有账号？" : "已有账号？"),
        q: common_vendor.t(isLogin.value ? "立即注册" : "去登录"),
        r: common_vendor.o(toggleMode)
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-d08ef7d4"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/login/index.js.map
