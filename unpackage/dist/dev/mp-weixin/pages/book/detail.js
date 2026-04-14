"use strict";
const common_vendor = require("../../common/vendor.js");
const stores_user = require("../../stores/user.js");
if (!Array) {
  const _easycom_uni_segmented_control2 = common_vendor.resolveComponent("uni-segmented-control");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  (_easycom_uni_segmented_control2 + _easycom_uni_icons2)();
}
const _easycom_uni_segmented_control = () => "../../uni_modules/uni-segmented-control/components/uni-segmented-control/uni-segmented-control.js";
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  (_easycom_uni_segmented_control + _easycom_uni_icons)();
}
const _sfc_main = {
  __name: "detail",
  setup(__props) {
    const userStore = stores_user.useUserStore();
    const book = common_vendor.ref({
      id: 1,
      title: "森林之火",
      author: "德勒·凡尔纳蒙(法)",
      category: "长篇科幻小说",
      rate: "9.8",
      borrowCount: "11.2",
      words: "31",
      cover: "/static/books/cover2.jpg",
      desc: "故事叙述在美国南北战争时期，几个被困在南军中的北方人，中途被风暴吹落在太平洋中的一个荒岛上，他们团结互助，建立起幸福的生活；直到格兰特船长的儿子罗伯尔所指挥的“邓肯号”经过那里时，才把他们搭救；回到美国之后，这几个“岛民”又重新开始他们在岛上建立的事业。"
    });
    const items = common_vendor.ref(["书籍介绍", "全部评论"]);
    const currentTab = common_vendor.ref(0);
    common_vendor.onLoad((options) => {
      if (options.id)
        ;
    });
    const onClickItem = (e) => {
      if (currentTab.value !== e.currentIndex) {
        currentTab.value = e.currentIndex;
      }
    };
    const handleBorrow = () => {
      if (!userStore.token) {
        common_vendor.index.navigateTo({ url: "/pages/login/index" });
        return;
      }
      common_vendor.index.showModal({
        title: "提示",
        content: "确认借阅此书吗？",
        success: function(res) {
          if (res.confirm) {
            common_vendor.index.showToast({ title: "借阅成功", icon: "success" });
          }
        }
      });
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: book.value.cover,
        b: common_vendor.t(book.value.title),
        c: common_vendor.t(book.value.author),
        d: common_vendor.t(book.value.category),
        e: common_vendor.t(book.value.rate),
        f: common_vendor.t(book.value.borrowCount),
        g: common_vendor.t(book.value.words),
        h: common_vendor.o(onClickItem),
        i: common_vendor.p({
          current: currentTab.value,
          values: items.value,
          styleType: "text",
          activeColor: "#4d7dfc"
        }),
        j: currentTab.value === 0
      }, currentTab.value === 0 ? {
        k: common_vendor.t(book.value.desc)
      } : {}, {
        l: currentTab.value === 1
      }, currentTab.value === 1 ? {} : {}, {
        m: common_vendor.p({
          type: "download",
          size: "24",
          color: "#333"
        }),
        n: common_vendor.o(handleBorrow),
        o: common_vendor.p({
          type: "headphones",
          size: "24",
          color: "#333"
        })
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-f3085b2f"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/book/detail.js.map
