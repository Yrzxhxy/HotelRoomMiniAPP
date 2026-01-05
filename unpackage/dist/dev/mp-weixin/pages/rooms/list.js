"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_request = require("../../utils/request.js");
const _sfc_main = {
  __name: "list",
  setup(__props) {
    const rooms = common_vendor.ref([]);
    const searchKeyword = common_vendor.ref("");
    const fetchRooms = async () => {
      try {
        const res = await utils_request.request({ url: "/rooms/" });
        rooms.value = res;
      } catch (e) {
        common_vendor.index.__f__("error", "at pages/rooms/list.vue:48", e);
      }
    };
    const filteredRooms = common_vendor.computed(() => {
      if (!searchKeyword.value)
        return rooms.value;
      return rooms.value.filter((room) => room.roomNo.includes(searchKeyword.value));
    });
    const getStatusClass = (status) => {
      switch (status) {
        case "空闲":
          return "status-free";
        case "占用":
          return "status-occupied";
        case "维修":
          return "status-repair";
        default:
          return "";
      }
    };
    const editRoom = (room) => {
      common_vendor.index.navigateTo({
        url: `/pages/rooms/edit?roomNo=${room.roomNo}`,
        success: (res) => {
          res.eventChannel.emit("acceptDataFromOpenerPage", { data: room });
        }
      });
    };
    const addRoom = () => {
      common_vendor.index.navigateTo({
        url: "/pages/rooms/edit"
      });
    };
    common_vendor.onMounted(() => {
      fetchRooms();
      common_vendor.index.$on("refreshRoomList", () => {
        fetchRooms();
      });
    });
    common_vendor.onUnmounted(() => {
      common_vendor.index.$off("refreshRoomList");
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o([($event) => searchKeyword.value = $event.detail.value, (...args) => _ctx.onSearch && _ctx.onSearch(...args)]),
        b: searchKeyword.value,
        c: common_vendor.f(filteredRooms.value, (room, k0, i0) => {
          var _a, _b;
          return {
            a: common_vendor.t(room.roomNo),
            b: common_vendor.t(room.roomStatus),
            c: common_vendor.n(getStatusClass(room.roomStatus)),
            d: common_vendor.t(((_a = room.roomType) == null ? void 0 : _a.roomTypeName) || "未知"),
            e: common_vendor.t(room.roomFloor),
            f: common_vendor.t(((_b = room.roomType) == null ? void 0 : _b.roomPrice) || 0),
            g: room.roomNo,
            h: common_vendor.o(($event) => editRoom(room), room.roomNo)
          };
        }),
        d: common_vendor.o(addRoom)
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-376f9afb"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/rooms/list.js.map
