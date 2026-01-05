"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_request = require("../../utils/request.js");
const _sfc_main = {
  __name: "list",
  setup(__props) {
    const guests = common_vendor.ref([]);
    const keyword = common_vendor.ref("");
    const fetchGuests = async () => {
      try {
        let url = "/guests/";
        if (keyword.value) {
          url = `/business/search/guests?keyword=${keyword.value}`;
        }
        const res = await utils_request.request({ url });
        guests.value = res;
      } catch (e) {
        common_vendor.index.__f__("error", "at pages/guests/list.vue:54", e);
      }
    };
    const handleSearch = () => {
      fetchGuests();
    };
    const formatDate = (dateStr) => {
      if (!dateStr)
        return "-";
      const date = new Date(dateStr);
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    };
    common_vendor.onMounted(() => {
      fetchGuests();
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.o(handleSearch),
        b: keyword.value,
        c: common_vendor.o(($event) => keyword.value = $event.detail.value),
        d: common_vendor.o(handleSearch),
        e: common_vendor.f(guests.value, (guest, k0, i0) => {
          return {
            a: common_vendor.t(guest.guestName),
            b: common_vendor.t(guest.guestGender),
            c: common_vendor.t(guest.phoneNum || "未录入"),
            d: common_vendor.t(guest.idCard),
            e: common_vendor.t(guest.address || "未录入"),
            f: common_vendor.t(formatDate(guest.checkInTime)),
            g: guest.guestId
          };
        }),
        f: guests.value.length === 0
      }, guests.value.length === 0 ? {} : {});
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-c4206705"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/guests/list.js.map
