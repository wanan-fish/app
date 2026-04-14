import { reactive, ref } from 'vue';

const useUserStore = () => {
  const token = ref(uni.getStorageSync('token') || '');
  const userInfo = reactive(uni.getStorageSync('userInfo') || {});

  const setToken = (newToken) => {
    token.value = newToken;
    uni.setStorageSync('token', newToken);
  };

  const setUserInfo = (info) => {
    Object.assign(userInfo, info);
    uni.setStorageSync('userInfo', info);
  };

  const logout = () => {
    token.value = '';
    for (let key in userInfo) delete userInfo[key];
    uni.removeStorageSync('token');
    uni.removeStorageSync('userInfo');
  };

  return { token, userInfo, setToken, setUserInfo, logout };
};

export default useUserStore;
