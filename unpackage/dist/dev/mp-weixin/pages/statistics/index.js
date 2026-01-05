"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_request = require("../../utils/request.js");
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const activeTab = common_vendor.ref("occupancy");
    const startDate = common_vendor.ref(new Date((/* @__PURE__ */ new Date()).setDate((/* @__PURE__ */ new Date()).getDate() - 30)).toISOString().split("T")[0]);
    const endDate = common_vendor.ref((/* @__PURE__ */ new Date()).toISOString().split("T")[0]);
    const selectedYear = common_vendor.ref((/* @__PURE__ */ new Date()).getFullYear());
    const occupancyStats = common_vendor.ref([]);
    const revenueStats = common_vendor.ref([]);
    const totalAnnualRevenue = common_vendor.computed(() => {
      return revenueStats.value.reduce((sum, item) => sum + parseFloat(item.monthlyRevenue), 0).toFixed(2);
    });
    const onStartDateChange = (e) => {
      startDate.value = e.detail.value;
    };
    const onEndDateChange = (e) => {
      endDate.value = e.detail.value;
    };
    const onYearChange = (e) => {
      selectedYear.value = parseInt(e.detail.value);
    };
    const fetchOccupancyStats = async () => {
      try {
        common_vendor.index.showLoading({ title: "统计中..." });
        const res = await utils_request.request({
          url: `/business/statistics/occupancy-rate?start_date=${startDate.value}&end_date=${endDate.value}`
        });
        occupancyStats.value = res;
      } catch (e) {
        common_vendor.index.__f__("error", "at pages/statistics/index.vue:99", e);
      } finally {
        common_vendor.index.hideLoading();
      }
    };
    const fetchRevenueStats = async () => {
      try {
        common_vendor.index.showLoading({ title: "统计中..." });
        const res = await utils_request.request({
          url: `/business/statistics/annual-revenue?year=${selectedYear.value}`
        });
        revenueStats.value = res;
      } catch (e) {
        common_vendor.index.__f__("error", "at pages/statistics/index.vue:113", e);
      } finally {
        common_vendor.index.hideLoading();
      }
    };
    common_vendor.onMounted(() => {
      fetchOccupancyStats();
      fetchRevenueStats();
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.n(activeTab.value === "occupancy" ? "active" : ""),
        b: common_vendor.o(($event) => activeTab.value = "occupancy"),
        c: common_vendor.n(activeTab.value === "revenue" ? "active" : ""),
        d: common_vendor.o(($event) => activeTab.value = "revenue"),
        e: activeTab.value === "occupancy"
      }, activeTab.value === "occupancy" ? common_vendor.e({
        f: common_vendor.t(startDate.value || "开始日期"),
        g: startDate.value,
        h: common_vendor.o(onStartDateChange),
        i: common_vendor.t(endDate.value || "结束日期"),
        j: endDate.value,
        k: common_vendor.o(onEndDateChange),
        l: common_vendor.o(fetchOccupancyStats),
        m: common_vendor.f(occupancyStats.value, (item, index, i0) => {
          return {
            a: common_vendor.t(item.roomTypeName),
            b: common_vendor.t(item.totalRoomCount),
            c: common_vendor.t(item.occupiedRoomCount),
            d: common_vendor.t(item.occupancyRate),
            e: index
          };
        }),
        n: occupancyStats.value.length === 0
      }, occupancyStats.value.length === 0 ? {} : {}) : {}, {
        o: activeTab.value === "revenue"
      }, activeTab.value === "revenue" ? common_vendor.e({
        p: common_vendor.t(selectedYear.value),
        q: selectedYear.value.toString(),
        r: common_vendor.o(onYearChange),
        s: common_vendor.o(fetchRevenueStats),
        t: revenueStats.value.length > 0
      }, revenueStats.value.length > 0 ? {
        v: common_vendor.t(totalAnnualRevenue.value)
      } : {}, {
        w: common_vendor.f(revenueStats.value, (item, index, i0) => {
          return {
            a: common_vendor.t(item.month),
            b: common_vendor.t(item.guestCount),
            c: common_vendor.t(item.monthlyRevenue),
            d: index
          };
        }),
        x: revenueStats.value.length === 0
      }, revenueStats.value.length === 0 ? {} : {}) : {});
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-6e199430"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/statistics/index.js.map
