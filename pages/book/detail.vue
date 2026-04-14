<template>
	<view class="container">
		<!-- 头部信息 -->
		<view class="header">
			<image class="cover" :src="book.cover" mode="aspectFill"></image>
			<view class="info">
				<text class="title">{{book.title}}</text>
				<text class="author">{{book.author}}</text>
				<text class="category">{{book.category}}</text>
			</view>
		</view>

		<!-- 统计信息 -->
		<view class="stats">
			<view class="stat-item">
				<text class="label">评分</text>
				<text class="value">{{book.rate}}分</text>
			</view>
			<view class="stat-item">
				<text class="label">借阅量</text>
				<text class="value">{{book.borrowCount}}人</text>
			</view>
			<view class="stat-item">
				<text class="label">字数</text>
				<text class="value">{{book.words}}万字</text>
			</view>
		</view>

		<!-- 选项卡 -->
		<view class="tabs">
			<uni-segmented-control :current="currentTab" :values="items" @clickItem="onClickItem" styleType="text" activeColor="#4d7dfc"></uni-segmented-control>
		</view>

		<view class="content" v-if="currentTab === 0">
			<text class="desc">{{book.desc}}</text>
		</view>

		<view class="content" v-if="currentTab === 1">
			<text class="empty">暂无评论</text>
		</view>

		<!-- 底部操作栏 -->
		<view class="bottom-bar">
			<view class="icon-btn">
				<uni-icons type="download" size="24" color="#333"></uni-icons>
				<text>收藏</text>
			</view>
			<button class="borrow-btn" @click="handleBorrow">开始借阅</button>
			<view class="icon-btn">
				<uni-icons type="headphones" size="24" color="#333"></uni-icons>
				<text>听书</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import useUserStore from '@/stores/user.js';
// import { getBookDetail } from '@/api/book';
// import { borrowBook } from '@/api/borrow';

const userStore = useUserStore();

const book = ref({
	id: 1,
	title: '森林之火',
	author: '德勒·凡尔纳蒙(法)',
	category: '长篇科幻小说',
	rate: '9.8',
	borrowCount: '11.2',
	words: '31',
	cover: '/static/books/cover2.jpg',
	desc: '故事叙述在美国南北战争时期，几个被困在南军中的北方人，中途被风暴吹落在太平洋中的一个荒岛上，他们团结互助，建立起幸福的生活；直到格兰特船长的儿子罗伯尔所指挥的“邓肯号”经过那里时，才把他们搭救；回到美国之后，这几个“岛民”又重新开始他们在岛上建立的事业。'
});

const items = ref(['书籍介绍', '全部评论']);
const currentTab = ref(0);

onLoad((options) => {
	if (options.id) {
		// fetch detail
	}
});

const onClickItem = (e) => {
	if (currentTab.value !== e.currentIndex) {
		currentTab.value = e.currentIndex;
	}
};

const handleBorrow = () => {
	if (!userStore.token) {
		uni.navigateTo({ url: '/pages/login/index' });
		return;
	}

	uni.showModal({
		title: '提示',
		content: '确认借阅此书吗？',
		success: function (res) {
			if (res.confirm) {
				uni.showToast({ title: '借阅成功', icon: 'success' });
				// borrowBook(book.value.id).then(...)
			}
		}
	});
};
</script>

<style scoped>
.container {
	background-color: #FFFFFF;
	min-height: 100vh;
	padding-bottom: 80px; /* 留出底部操作栏空间 */
}

.header {
	display: flex;
	padding: 20px;
	background-color: #f7f9ff;
}

.cover {
	width: 100px;
	height: 140px;
	border-radius: 8px;
	margin-right: 20px;
	background-color: #e0e0e0;
}

.info {
	display: flex;
	flex-direction: column;
	justify-content: center;
}

.title {
	font-size: 20px;
	font-weight: bold;
	margin-bottom: 10px;
}

.author, .category {
	font-size: 14px;
	color: #666;
	margin-bottom: 5px;
}

.category {
	background-color: #e6eFFF;
	color: #4d7dfc;
	padding: 2px 8px;
	border-radius: 12px;
	display: inline-block;
	max-width: 120px;
	text-align: center;
}

.stats {
	display: flex;
	justify-content: space-around;
	padding: 15px 20px;
	background-color: #f9f9f9;
	margin: 15px 20px;
	border-radius: 10px;
}

.stat-item {
	display: flex;
	flex-direction: column;
	align-items: center;
}

.label {
	font-size: 12px;
	color: #999;
	margin-bottom: 5px;
}

.value {
	font-size: 16px;
	font-weight: bold;
	color: #333;
}

.tabs {
	padding: 0 20px;
}

.content {
	padding: 20px;
}

.desc {
	font-size: 14px;
	color: #444;
	line-height: 1.8;
}

.empty {
	text-align: center;
	color: #999;
	padding: 20px;
}

.bottom-bar {
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	height: 60px;
	background-color: #fff;
	box-shadow: 0 -2px 10px rgba(0,0,0,0.05);
	display: flex;
	align-items: center;
	justify-content: space-around;
	padding: 0 10px;
	padding-bottom: env(safe-area-inset-bottom);
}

.icon-btn {
	display: flex;
	flex-direction: column;
	align-items: center;
	font-size: 10px;
	color: #333;
}

.borrow-btn {
	background-color: #1c1c1e;
	color: #fff;
	width: 180px;
	height: 40px;
	line-height: 40px;
	border-radius: 20px;
	font-size: 16px;
	font-weight: bold;
}
</style>