<template>
	<view class="container">
		<view class="search-box">
			<uni-search-bar placeholder="搜索借阅架" bgColor="#EEEEEE" radius="20"/>
		</view>

		<view class="shelf-header">
			<text class="title">我的书架</text>
			<text class="subtitle">历史记录</text>
		</view>

		<view class="grid">
			<view class="grid-item" v-for="(item, index) in borrowList" :key="index" @click="goToDetail(item.bookId)">
				<image class="cover" :src="item.cover" mode="aspectFill"></image>
				<text class="book-title">{{item.title}}</text>
				<text class="status">{{item.status}}</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue';
// import { getBorrowList } from '@/api/borrow';

const borrowList = ref([
	{ bookId: 1, title: '深时之旅', status: '剩 18 天', cover: '/static/books/cover3.jpg' },
	{ bookId: 2, title: '保护野生动物', status: '剩 7 天', cover: '/static/books/cover2.jpg' },
	{ bookId: 3, title: '森林之火', status: '已逾期', cover: '/static/books/cover2.jpg' },
	{ bookId: 4, title: '假日海滩', status: '剩 3 天', cover: '/static/books/cover1.jpg' }
]);

const goToDetail = (id) => {
	uni.navigateTo({ url: `/pages/book/detail?id=${id}` });
};

onMounted(() => {
	// 初始化时调用 getBorrowList 渲染
});
</script>

<style scoped>
.container {
	padding: 0 15px;
	background-color: #FFFFFF;
	min-height: 100vh;
}

.search-box {
	margin-top: 10px;
	margin-bottom: 20px;
}

.shelf-header {
	display: flex;
	align-items: flex-end;
	margin-bottom: 20px;
}

.title {
	font-size: 20px;
	font-weight: bold;
	margin-right: 15px;
	color: #333;
}

.subtitle {
	font-size: 14px;
	color: #999;
}

.grid {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
}

.grid-item {
	width: calc(33% - 10px);
	display: flex;
	flex-direction: column;
	align-items: center;
	margin-bottom: 20px;
}

.cover {
	width: 100%;
	height: 140px;
	border-radius: 8px;
	background-color: #f0f0f0;
	margin-bottom: 8px;
}

.book-title {
	font-size: 14px;
	font-weight: bold;
	color: #333;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
	width: 100%;
	text-align: center;
}

.status {
	font-size: 12px;
	color: #888;
	margin-top: 4px;
}
</style>