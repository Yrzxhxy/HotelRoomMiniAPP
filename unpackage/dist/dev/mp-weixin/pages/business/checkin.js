"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_request = require("../../utils/request.js");
const _sfc_main = {
  __name: "checkin",
  setup(__props) {
    const form = common_vendor.ref({
      guestName: "",
      guestGender: "男",
      guestAge: null,
      idCard: "",
      phoneNum: "",
      comeFrom: "",
      workplace: "",
      address: "",
      roomNo: "",
      stayDays: 1,
      depositMoney: 0,
      remark: ""
    });
    const availableRooms = common_vendor.ref([]);
    const fetchAvailableRooms = async () => {
      try {
        const res = await utils_request.request({ url: "/rooms/" });
        availableRooms.value = res.filter((r) => r.roomStatus === "空闲");
      } catch (e) {
        common_vendor.index.__f__("error", "at pages/business/checkin.vue:102", e);
      }
    };
    const handleRoomChange = (e) => {
      const index = e.detail.value;
      form.value.roomNo = availableRooms.value[index].roomNo;
    };
    const handleSubmit = async () => {
      if (!form.value.guestName || !form.value.idCard || !form.value.roomNo) {
        common_vendor.index.showToast({ title: "请填写必填项", icon: "none" });
        return;
      }
      const idCardReg = /^\d{17}[\dXx]$/;
      if (!idCardReg.test(form.value.idCard)) {
        common_vendor.index.showToast({ title: "身份证格式错误", icon: "none" });
        return;
      }
      if (form.value.phoneNum) {
        const phoneReg = /^1[3-9]\d{9}$/;
        if (!phoneReg.test(form.value.phoneNum)) {
          common_vendor.index.showToast({ title: "手机号格式错误", icon: "none" });
          return;
        }
      }
      const submitData = {
        ...form.value,
        stayDays: parseInt(form.value.stayDays) || 0,
        depositMoney: parseFloat(form.value.depositMoney) || 0,
        guestAge: form.value.guestAge ? parseInt(form.value.guestAge) : null,
        roomNo: form.value.roomNo.trim()
        // 确保去除空格
      };
      try {
        await utils_request.request({
          url: "/guests/",
          method: "POST",
          data: submitData
        });
        common_vendor.index.showToast({ title: "办理成功" });
        common_vendor.index.$emit("refreshStats");
        setTimeout(() => {
          common_vendor.index.navigateBack();
        }, 1500);
      } catch (e) {
        common_vendor.index.__f__("error", "at pages/business/checkin.vue:157", "办理入住失败:", e);
      }
    };
    common_vendor.onMounted(() => {
      fetchAvailableRooms();
    });
    return (_ctx, _cache) => {
      return {
        a: form.value.guestName,
        b: common_vendor.o(($event) => form.value.guestName = $event.detail.value),
        c: form.value.guestGender === "男",
        d: form.value.guestGender === "女",
        e: common_vendor.o((e) => form.value.guestGender = e.detail.value),
        f: form.value.guestAge,
        g: common_vendor.o(($event) => form.value.guestAge = $event.detail.value),
        h: form.value.idCard,
        i: common_vendor.o(($event) => form.value.idCard = $event.detail.value),
        j: form.value.phoneNum,
        k: common_vendor.o(($event) => form.value.phoneNum = $event.detail.value),
        l: form.value.comeFrom,
        m: common_vendor.o(($event) => form.value.comeFrom = $event.detail.value),
        n: form.value.workplace,
        o: common_vendor.o(($event) => form.value.workplace = $event.detail.value),
        p: form.value.address,
        q: common_vendor.o(($event) => form.value.address = $event.detail.value),
        r: common_vendor.t(form.value.roomNo ? "房间: " + form.value.roomNo : "请选择房间"),
        s: availableRooms.value,
        t: common_vendor.o(handleRoomChange),
        v: form.value.stayDays,
        w: common_vendor.o(($event) => form.value.stayDays = $event.detail.value),
        x: form.value.depositMoney,
        y: common_vendor.o(($event) => form.value.depositMoney = $event.detail.value),
        z: form.value.remark,
        A: common_vendor.o(($event) => form.value.remark = $event.detail.value),
        B: common_vendor.o(handleSubmit)
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-d3bf79e8"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/business/checkin.js.map
