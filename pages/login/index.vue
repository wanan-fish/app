<template>
	<view class="container">
		<view class="header">
			<text class="title">{{ isLogin ? '登录借阅系统' : '注册新账号' }}</text>
			<text class="subtitle">{{ isLogin ? '欢迎回来，请登录您的账号' : '填写以下信息以完成注册' }}</text>
		</view>

		<view class="form">
			<view class="input-group">
				<uni-icons type="person" size="20" color="#999" class="icon"></uni-icons>
				<input type="text" v-model="formData.username" placeholder="请输入用户名" class="input" />
			</view>
			
			<view class="input-group" v-if="!isLogin">
				<uni-icons type="email" size="20" color="#999" class="icon"></uni-icons>
				<input type="text" v-model="formData.email" placeholder="请输入邮箱地址" class="input" />
			</view>

			<view class="input-group">
				<uni-icons type="locked" size="20" color="#999" class="icon"></uni-icons>
				<input type="password" v-model="formData.password" placeholder="请输入密码" class="input" />
			</view>

			<button class="submit-btn" @click="handleSubmit" :loading="loading">
				{{ isLogin ? '登 录' : '注 册' }}
			</button>

			<view class="switch-action">
				<text class="text">{{ isLogin ? '还没有账号？' : '已有账号？' }}</text>
				<text class="link" @click="toggleMode">{{ isLogin ? '立即注册' : '去登录' }}</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, reactive } from 'vue';
// import { login, register } from '@/api/auth';
import useUserStore from '@/stores/user.js';

const userStore = useUserStore();
const isLogin = ref(true);
const loading = ref(false);

const formData = reactive({
	username: '',
	password: '',
	email: ''
});

const toggleMode = () => {
	isLogin.value = !isLogin.value;
	formData.username = '';
	formData.password = '';
	formData.email = '';
};

const handleSubmit = async () => {
	if (!formData.username || !formData.password) {
		uni.showToast({ title: '请填写完整账号和密码', icon: 'none' });
		return;
	}
	if (!isLogin.value && !formData.email) {
		uni.showToast({ title: '请填写邮箱', icon: 'none' });
		return;
	}

	loading.value = true;
	try {
		if (isLogin.value) {
			// const res = await login({ username: formData.username, password: formData.password });
			// 模拟登录成功点：
			const mockToken = 'mock-jwt-token-123';
			userStore.setToken(mockToken);
			userStore.setUserInfo({ username: formData.username, id: 10086 });
			
			uni.showToast({ title: '登录成功', icon: 'success' });
			setTimeout(() => {
				uni.navigateBack({ delta: 1, fail: () => uni.switchTab({ url: '/pages/index/index' }) });
			}, 1000);
		} else {
			// const res = await register({ username: formData.username, password: formData.password, email: formData.email });
			uni.showToast({ title: '注册成功，请登录', icon: 'success' });
			toggleMode();
		}
	} catch (error) {
		uni.showToast({ title: isLogin.value ? '登录失败' : '注册失败', icon: 'none' });
	} finally {
		loading.value = false;
	}
};
</script>

<style scoped>
.container {
	padding: 40px 30px;
	background-color: #FFFFFF;
	min-height: 100vh;
}

.header {
	margin-bottom: 50px;
	margin-top: 20px;
}

.title {
	font-size: 28px;
	font-weight: bold;
	color: #333;
	display: block;
	margin-bottom: 10px;
}

.subtitle {
	font-size: 14px;
	color: #999;
}

.form {
	display: flex;
	flex-direction: column;
}

.input-group {
	display: flex;
	align-items: center;
	border-bottom: 1px solid #eee;
	padding: 10px 5px;
	margin-bottom: 25px;
}

.icon {
	margin-right: 15px;
}

.input {
	flex: 1;
	font-size: 16px;
	height: 40px;
}

.submit-btn {
	background-color: #4d7dfc;
	color: #fff;
	border-radius: 25px;
	height: 50px;
	line-height: 50px;
	font-size: 16px;
	margin-top: 20px;
	margin-bottom: 30px;
}

.submit-btn::after {
	border: none;
}

.switch-action {
	display: flex;
	justify-content: center;
	align-items: center;
	font-size: 14px;
}

.switch-action .text {
	color: #999;
}

.switch-action .link {
	color: #4d7dfc;
	font-weight: 500;
	margin-left: 5px;
}
</style>