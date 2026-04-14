"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_uni_search_bar2 = common_vendor.resolveComponent("uni-search-bar");
  const _easycom_uni_rate2 = common_vendor.resolveComponent("uni-rate");
  (_easycom_uni_search_bar2 + _easycom_uni_rate2)();
}
const _easycom_uni_search_bar = () => "../../uni_modules/uni-search-bar/components/uni-search-bar/uni-search-bar.js";
const _easycom_uni_rate = () => "../../uni_modules/uni-rate/components/uni-rate/uni-rate.js";
if (!Math) {
  (_easycom_uni_search_bar + _easycom_uni_rate)();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const recommendList = common_vendor.ref([
      { id: 1, title: "假日海滩", author: "得勒·凡尔纳蒙", cover: "/static/books/cover1.jpg" },
      { id: 2, title: "保护野生动物", author: "约翰·坎贝尔利", cover: "/static/books/cover2.jpg" }
    ]);
    const hotList = common_vendor.ref([
      { id: 1, title: "假日海滩", rate: 4.5, desc: "此书是坎贝尔利的精神自传...", cover: "/static/books/cover1.jpg" },
      { id: 3, title: "深时之旅", rate: 4.8, desc: "这书讲述了...", cover: "/static/books/cover3.jpg" }
    ]);
    const search = (res) => {
      common_vendor.index.__f__("log", "at pages/index/index.vue:61", "Search:", res.value);
    };
    const input = (res) => {
    };
    const goToDetail = (id) => {
      common_vendor.index.navigateTo({ url: `/pages/book/detail?id=${id}` });
    };
    common_vendor.onMounted(() => {
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(search),
        b: common_vendor.o(input),
        c: common_vendor.p({
          placeholder: "搜索书名/作者",
          bgColor: "#EEEEEE"
        }),
        d: common_vendor.f(recommendList.value, (item, index, i0) => {
          return {
            a: item.cover,
            b: common_vendor.t(item.title),
            c: common_vendor.t(item.author),
            d: index,
            e: common_vendor.o(($event) => goToDetail(item.id), index)
          };
        }),
        e: common_vendor.f(hotList.value, (item, index, i0) => {
          return {
            a: item.cover,
            b: common_vendor.t(item.title),
            c: "1cf27b2a-1-" + i0,
            d: common_vendor.p({
              value: item.rate,
              size: "14",
              max: "5",
              disabled: true
            }),
            e: common_vendor.t(item.desc),
            f: index,
            g: common_vendor.o(($event) => goToDetail(item.id), index)
          };
        })
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-1cf27b2a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
