"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_request = require("../../utils/request.js");
const _sfc_main = {
  __name: "edit",
  setup(__props) {
    const form = common_vendor.ref({
      roomNo: "",
      roomTypeId: "",
      roomFloor: 1,
      roomBedCount: 1,
      roomStatus: "空闲"
    });
    const isEdit = common_vendor.ref(false);
    const roomTypes = common_vendor.ref([]);
    const instance = common_vendor.getCurrentInstance();
    const fetchRoomTypes = async () => {
      try {
        const res = await utils_request.request({ url: "/rooms/room-types/" });
        roomTypes.value = res;
      } catch (e) {
        common_vendor.index.__f__("error", "at pages/rooms/edit.vue:67", e);
      }
    };
    const getRoomTypeName = () => {
      const type = roomTypes.value.find((t) => t.roomTypeId === form.value.roomTypeId);
      return type ? type.roomTypeName : "";
    };
    const handleTypeChange = (e) => {
      const index = e.detail.value;
      form.value.roomTypeId = roomTypes.value[index].roomTypeId;
    };
    const handleStatusChange = (e) => {
      const statuses = ["空闲", "占用", "维修"];
      form.value.roomStatus = statuses[e.detail.value];
    };
    const handleSubmit = async () => {
      if (!form.value.roomNo || !form.value.roomTypeId) {
        common_vendor.index.showToast({ title: "请填写必填项", icon: "none" });
        return;
      }
      try {
        if (isEdit.value) {
          common_vendor.index.showToast({ title: "后端暂未提供更新接口", icon: "none" });
        } else {
          await utils_request.request({
            url: "/rooms/",
            method: "POST",
            data: form.value
          });
          common_vendor.index.showToast({ title: "录入成功" });
          common_vendor.index.$emit("refreshRoomList");
          setTimeout(() => common_vendor.index.navigateBack(), 1500);
        }
      } catch (e) {
        common_vendor.index.__f__("error", "at pages/rooms/edit.vue:111", e);
      }
    };
    const handleDelete = async () => {
      common_vendor.index.showModal({
        title: "确认删除",
        content: "确定要删除该房间吗？",
        success: async (res) => {
          if (res.confirm) {
            try {
              common_vendor.index.showToast({ title: "后端暂未提供删除接口", icon: "none" });
            } catch (e) {
              common_vendor.index.__f__("error", "at pages/rooms/edit.vue:125", e);
            }
          }
        }
      });
    };
    common_vendor.onLoad((options) => {
      if (options.roomNo) {
        isEdit.value = true;
        form.value.roomNo = options.roomNo;
        const eventChannel = instance.proxy.getOpenerEventChannel();
        if (eventChannel && eventChannel.on) {
          eventChannel.on("acceptDataFromOpenerPage", (data) => {
            const room = data.data;
            form.value = {
              roomNo: room.roomNo,
              roomTypeId: room.roomTypeId,
              roomFloor: room.roomFloor,
              roomBedCount: room.roomBedCount,
              roomStatus: room.roomStatus
            };
          });
        }
      }
    });
    common_vendor.onMounted(() => {
      fetchRoomTypes();
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: isEdit.value,
        b: form.value.roomNo,
        c: common_vendor.o(($event) => form.value.roomNo = $event.detail.value),
        d: common_vendor.t(getRoomTypeName() || "请选择房型"),
        e: roomTypes.value,
        f: common_vendor.o(handleTypeChange),
        g: form.value.roomFloor,
        h: common_vendor.o(($event) => form.value.roomFloor = $event.detail.value),
        i: form.value.roomBedCount,
        j: common_vendor.o(($event) => form.value.roomBedCount = $event.detail.value),
        k: common_vendor.t(form.value.roomStatus),
        l: ["空闲", "占用", "维修"],
        m: common_vendor.o(handleStatusChange),
        n: common_vendor.t(isEdit.value ? "保存修改" : "立即录入"),
        o: isEdit.value
      }, isEdit.value ? {
        p: common_vendor.o(handleDelete)
      } : {}, {
        q: common_vendor.o(handleSubmit)
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-b70c0b9f"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/rooms/edit.js.map
