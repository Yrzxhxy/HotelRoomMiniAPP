"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_request = require("../../utils/request.js");
const _sfc_main = {
  __name: "list",
  setup(__props) {
    const guests = common_vendor.ref([]);
    const activeTab = common_vendor.ref("current");
    const searchKeyword = common_vendor.ref("");
    const detailVisible = common_vendor.ref(false);
    const selectedGuestDetail = common_vendor.ref(null);
    const fetchGuests = async () => {
      try {
        const url = searchKeyword.value ? `/business/search/guests?keyword=${searchKeyword.value}` : "/guests/";
        const res = await utils_request.request({ url });
        guests.value = res;
      } catch (e) {
        common_vendor.index.__f__("error", "at pages/business/list.vue:115", e);
      }
    };
    const handleSearch = () => {
      fetchGuests();
    };
    const showDetail = async (guest) => {
      try {
        common_vendor.index.showLoading({ title: "加载中" });
        const res = await utils_request.request({ url: `/business/cost-detail/${guest.guestId}` });
        selectedGuestDetail.value = res;
        detailVisible.value = true;
      } catch (e) {
        common_vendor.index.__f__("error", "at pages/business/list.vue:130", e);
        common_vendor.index.showToast({ title: "获取明细失败", icon: "none" });
      } finally {
        common_vendor.index.hideLoading();
      }
    };
    const filteredGuests = common_vendor.computed(() => {
      if (activeTab.value === "current") {
        return guests.value.filter((g) => !g.checkOutTime);
      } else {
        return guests.value.filter((g) => g.checkOutTime);
      }
    });
    const formatDate = (dateStr) => {
      if (!dateStr)
        return "-";
      const date = new Date(dateStr);
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")} ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
    };
    const calculateTotal = (guest) => {
      if (guest.checkOutTime) {
        return (parseFloat(guest.roomCost) || 0).toFixed(2);
      } else {
        const stayCost = (parseFloat(guest.roomPrice) || 0) * (parseInt(guest.stayDays) || 0);
        const deposit = parseFloat(guest.depositMoney) || 0;
        return (stayCost + deposit).toFixed(2);
      }
    };
    const handleCheckout = (guest) => {
      common_vendor.index.showModal({
        title: "确认退房",
        content: `确定要为 ${guest.guestName} (房间 ${guest.roomNo}) 办理退房吗？`,
        success: async (res) => {
          if (res.confirm) {
            try {
              await utils_request.request({
                url: `/guests/${guest.guestId}/checkout`,
                method: "POST"
              });
              common_vendor.index.showToast({ title: "退房成功" });
              common_vendor.index.$emit("refreshStats");
              fetchGuests();
            } catch (e) {
              common_vendor.index.__f__("error", "at pages/business/list.vue:179", e);
            }
          }
        }
      });
    };
    const goToCheckin = () => {
      common_vendor.index.navigateTo({ url: "/pages/business/checkin" });
    };
    common_vendor.onMounted(() => {
      fetchGuests();
      common_vendor.index.$on("refreshStats", fetchGuests);
    });
    common_vendor.onUnmounted(() => {
      common_vendor.index.$off("refreshStats", fetchGuests);
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.o(handleSearch),
        b: searchKeyword.value,
        c: common_vendor.o(($event) => searchKeyword.value = $event.detail.value),
        d: common_vendor.o(handleSearch),
        e: common_vendor.n(activeTab.value === "current" ? "active" : ""),
        f: common_vendor.o(($event) => activeTab.value = "current"),
        g: common_vendor.n(activeTab.value === "history" ? "active" : ""),
        h: common_vendor.o(($event) => activeTab.value = "history"),
        i: common_vendor.f(filteredGuests.value, (guest, k0, i0) => {
          return common_vendor.e({
            a: common_vendor.t(guest.guestName),
            b: common_vendor.t(guest.roomNo),
            c: common_vendor.t(formatDate(guest.checkInTime)),
            d: guest.checkOutTime
          }, guest.checkOutTime ? {
            e: common_vendor.t(formatDate(guest.checkOutTime))
          } : {}, {
            f: common_vendor.t(guest.stayDays),
            g: common_vendor.t(guest.roomPrice),
            h: common_vendor.t(guest.depositMoney),
            i: common_vendor.t(guest.checkOutTime ? "结算金额:" : "预计金额:"),
            j: common_vendor.t(calculateTotal(guest)),
            k: !guest.checkOutTime
          }, !guest.checkOutTime ? {
            l: common_vendor.o(($event) => handleCheckout(guest), guest.guestId)
          } : {}, {
            m: guest.guestId,
            n: common_vendor.o(($event) => showDetail(guest), guest.guestId)
          });
        }),
        j: detailVisible.value
      }, detailVisible.value ? common_vendor.e({
        k: common_vendor.o(($event) => detailVisible.value = false),
        l: selectedGuestDetail.value
      }, selectedGuestDetail.value ? common_vendor.e({
        m: common_vendor.t(selectedGuestDetail.value.guestName),
        n: common_vendor.t(selectedGuestDetail.value.roomNo),
        o: common_vendor.t(selectedGuestDetail.value.roomTypeName),
        p: common_vendor.t(selectedGuestDetail.value.depositMoney),
        q: common_vendor.t(selectedGuestDetail.value.actualStayDays),
        r: common_vendor.t(selectedGuestDetail.value.roomPrice),
        s: common_vendor.t(selectedGuestDetail.value.roomCost),
        t: common_vendor.t(selectedGuestDetail.value.refundMoney),
        v: !selectedGuestDetail.value.checkOutTime
      }, !selectedGuestDetail.value.checkOutTime ? {} : {}) : {}, {
        w: common_vendor.o(() => {
        }),
        x: common_vendor.o(($event) => detailVisible.value = false)
      }) : {}, {
        y: common_vendor.o(goToCheckin)
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-ea20e64d"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/business/list.js.map
