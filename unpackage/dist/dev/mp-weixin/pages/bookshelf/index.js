"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_uni_search_bar2 = common_vendor.resolveComponent("uni-search-bar");
  _easycom_uni_search_bar2();
}
const _easycom_uni_search_bar = () => "../../uni_modules/uni-search-bar/components/uni-search-bar/uni-search-bar.js";
if (!Math) {
  _easycom_uni_search_bar();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const borrowList = common_vendor.ref([
      { bookId: 1, title: "深时之旅", status: "剩 18 天", cover: "/static/books/cover3.jpg" },
      { bookId: 2, title: "保护野生动物", status: "剩 7 天", cover: "/static/books/cover2.jpg" },
      { bookId: 3, title: "森林之火", status: "已逾期", cover: "/static/books/cover2.jpg" },
      { bookId: 4, title: "假日海滩", status: "剩 3 天", cover: "/static/books/cover1.jpg" }
    ]);
    const goToDetail = (id) => {
      common_vendor.index.navigateTo({ url: `/pages/book/detail?id=${id}` });
    };
    common_vendor.onMounted(() => {
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.p({
          placeholder: "搜索借阅架",
          bgColor: "#EEEEEE",
          radius: "20"
        }),
        b: common_vendor.f(borrowList.value, (item, index, i0) => {
          return {
            a: item.cover,
            b: common_vendor.t(item.title),
            c: common_vendor.t(item.status),
            d: index,
            e: common_vendor.o(($event) => goToDetail(item.bookId), index)
          };
        })
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-307516dc"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/bookshelf/index.js.map
