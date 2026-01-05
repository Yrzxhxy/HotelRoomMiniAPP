const BASE_URL = 'http://localhost:8000'; // 修改为你的后端地址

const request = (options) => {
  return new Promise((resolve, reject) => {
    uni.request({
      url: BASE_URL + options.url,
      method: options.method || 'GET',
      data: options.data || {},
      header: options.header || {
        'Content-Type': 'application/json'
      },
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data);
        } else {
          let errorMsg = '请求失败';
          if (res.data && res.data.detail) {
            if (Array.isArray(res.data.detail)) {
              // 处理 FastAPI 验证错误数组
              errorMsg = res.data.detail.map(err => err.msg).join(', ');
            } else {
              errorMsg = res.data.detail;
            }
          }
          uni.showToast({
            title: errorMsg,
            icon: 'none',
            duration: 2000
          });
          reject(res);
        }
      },
      fail: (err) => {
        uni.showToast({
          title: '网络错误',
          icon: 'none'
        });
        reject(err);
      }
    });
  });
};

export default request;
