"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_request = require("../../utils/request.js");
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const today = common_vendor.ref((/* @__PURE__ */ new Date()).toLocaleDateString());
    const occupancyRate = common_vendor.ref(0);
    const freeRoomsCount = common_vendor.ref(0);
    const fetchStats = async () => {
      try {
        const roomStats = await utils_request.request({
          url: "/rooms/stats/summary"
        });
        if (roomStats) {
          freeRoomsCount.value = roomStats.free;
          const total = roomStats.total || 0;
          const occupied = roomStats.occupied || 0;
          occupancyRate.value = total > 0 ? Math.round(occupied / total * 100) : 0;
        }
      } catch (e) {
        common_vendor.index.__f__("error", "at pages/index/index.vue:86", "获取统计数据失败:", e);
      }
    };
    const navigateTo = (url) => {
      common_vendor.index.navigateTo({
        url
      });
    };
    common_vendor.onLoad(() => {
      common_vendor.index.$on("refreshStats", () => {
        common_vendor.index.__f__("log", "at pages/index/index.vue:99", "收到刷新指令，更新概览数据");
        fetchStats();
      });
    });
    common_vendor.onShow(() => {
      fetchStats();
    });
    common_vendor.onUnmounted(() => {
      common_vendor.index.$off("refreshStats");
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.t(today.value),
        b: common_vendor.t(occupancyRate.value),
        c: common_vendor.t(freeRoomsCount.value),
        d: common_vendor.o(($event) => navigateTo("/pages/business/checkin")),
        e: common_vendor.o(($event) => navigateTo("/pages/rooms/list")),
        f: common_vendor.o(($event) => navigateTo("/pages/guests/list")),
        g: common_vendor.o(($event) => navigateTo("/pages/business/list")),
        h: common_vendor.o(($event) => navigateTo("/pages/statistics/index"))
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-1cf27b2a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
