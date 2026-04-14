const BASE_URL = 'http://localhost:8080';

export function request(options = {}) {
  let token = '';
  try {
    token = uni.getStorageSync('token');
  } catch (e) {}

  return new Promise((resolve, reject) => {
    uni.request({
      url: BASE_URL + options.url,
      method: options.method || 'GET',
      data: options.data,
      header: {
        'Authorization': token ? `Bearer ${token}` : '',
        ...options.header
      },
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data);
        } else if (res.statusCode === 401) {
          uni.showToast({ title: '登录信息过期，请重新登录', icon: 'none' });
          uni.navigateTo({ url: '/pages/login/index' });
          reject(res);
        } else {
          uni.showToast({ title: res.data?.message || '请求失败', icon: 'none' });
          reject(res);
        }
      },
      fail: (err) => {
        uni.showToast({ title: '网络异常', icon: 'none' });
        reject(err);
      }
    });
  });
}
