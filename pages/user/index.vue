<template>
	<view class="container">
		<view class="header" @click="handleHeaderClick">
			<image class="avatar" src="/static/default-avatar.png" mode="aspectFill"></image>
			<view class="user-info" v-if="userStore.token">
				<text class="name">{{ userStore.userInfo.username || '默认借阅证' }}</text>
				<text class="id">NO. {{ userStore.userInfo.id || '10086' }}</text>
			</view>
			<view class="user-info" v-else>
				<text class="name">未登录</text>
				<text class="id">点击登录或注册，体验更多功能</text>
			</view>
		</view>

		<view class="stats">
			<view class="stat-item">
				<text class="count">{{ userStore.token ? '2' : '-' }}</text>
				<text class="label">在借中</text>
			</view>
			<view class="stat-item">
				<text class="count">{{ userStore.token ? '15' : '-' }}</text>
				<text class="label">已归还</text>
			</view>
			<view class="stat-item">
				<text class="count highlight">{{ userStore.token ? '1' : '-' }}</text>
				<text class="label">有逾期</text>
			</view>
		</view>

		<view class="actions">
			<uni-list>
				<uni-list-item title="修改资料" showArrow></uni-list-item>
				<uni-list-item title="帮助中心" showArrow></uni-list-item>
				<uni-list-item v-if="userStore.token" title="退出登录" showArrow @click="handleLogout"></uni-list-item>
			</uni-list>
		</view>
	</view>
</template>

<script setup>
import { onMounted } from 'vue';
import useUserStore from '@/stores/user';

const userStore = useUserStore();

const handleHeaderClick = () => {
	if (!userStore.token) {
		uni.navigateTo({ url: '/pages/login/index' });
	}
};

const handleLogout = () => {
	uni.showModal({
		title: '提示',
		content: '确定要退出登录吗？',
		success: function (res) {
			if (res.confirm) {
				userStore.logout();
				uni.showToast({ title: '已退出', icon: 'none' });
			}
		}
	});
};
</script>

<style scoped>
.container {
	min-height: 100vh;
	background-color: #F8F8F8;
}

.header {
	display: flex;
	align-items: center;
	padding: 40px 20px;
	background-color: #fff;
	margin-bottom: 20px;
}

.avatar {
	width: 60px;
	height: 60px;
	border-radius: 30px;
	margin-right: 15px;
	background-color: #ddd;
}

.user-info {
	display: flex;
	flex-direction: column;
}

.name {
	font-size: 18px;
	font-weight: bold;
	color: #333;
	margin-bottom: 5px;
}

.id {
	font-size: 14px;
	color: #999;
}

.stats {
	display: flex;
	background-color: #fff;
	padding: 20px 0;
	margin-bottom: 20px;
}

.stat-item {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
}

.count {
	font-size: 20px;
	font-weight: bold;
	color: #333;
	margin-bottom: 5px;
}

.highlight {
	color: red;
}

.label {
	font-size: 12px;
	color: #666;
}
</style>