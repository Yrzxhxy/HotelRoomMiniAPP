"use strict";
const common_vendor = require("../common/vendor.js");
const BASE_URL = "http://localhost:8000";
const request = (options) => {
  return new Promise((resolve, reject) => {
    common_vendor.index.request({
      url: BASE_URL + options.url,
      method: options.method || "GET",
      data: options.data || {},
      header: options.header || {
        "Content-Type": "application/json"
      },
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data);
        } else {
          let errorMsg = "请求失败";
          if (res.data && res.data.detail) {
            if (Array.isArray(res.data.detail)) {
              errorMsg = res.data.detail.map((err) => err.msg).join(", ");
            } else {
              errorMsg = res.data.detail;
            }
          }
          common_vendor.index.showToast({
            title: errorMsg,
            icon: "none",
            duration: 2e3
          });
          reject(res);
        }
      },
      fail: (err) => {
        common_vendor.index.showToast({
          title: "网络错误",
          icon: "none"
        });
        reject(err);
      }
    });
  });
};
exports.request = request;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/request.js.map
