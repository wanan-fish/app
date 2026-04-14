<template>
	<view class="container">
		<!-- Search Bar -->
		<view class="search-box">
			<uni-search-bar placeholder="搜索书名/作者" bgColor="#EEEEEE" @confirm="search" @input="input" />
		</view>

		<!-- 为你推荐 -->
		<view class="section">
			<view class="section-header">
				<text class="title">为你推荐</text>
				<text class="more">查看全部</text>
			</view>
			<scroll-view class="recommend-scroll" scroll-x="true">
				<view class="recommend-list">
					<view class="recommend-item" v-for="(item, index) in recommendList" :key="index" @click="goToDetail(item.id)">
						<image class="cover" :src="item.cover" mode="aspectFill"></image>
						<text class="book-title">{{item.title}}</text>
						<text class="author">{{item.author}}</text>
					</view>
				</view>
			</scroll-view>
		</view>

		<!-- 今日热门 -->
		<view class="section">
			<view class="section-header">
				<text class="title">今日热门</text>
			</view>
			<view class="hot-list">
				<view class="hot-item" v-for="(item, index) in hotList" :key="index" @click="goToDetail(item.id)">
					<image class="cover" :src="item.cover" mode="aspectFill"></image>
					<view class="info">
						<view class="info-top">
							<text class="book-title">{{item.title}}</text>
							<uni-rate :value="item.rate" size="14" max="5" disabled></uni-rate>
						</view>
						<text class="desc">{{item.desc}}</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue';
// import { getBookList } from '@/api/book';

const recommendList = ref([
	{ id: 1, title: '假日海滩', author: '得勒·凡尔纳蒙', cover: '/static/books/cover1.jpg' },
	{ id: 2, title: '保护野生动物', author: '约翰·坎贝尔利', cover: '/static/books/cover2.jpg' }
]);

const hotList = ref([
	{ id: 1, title: '假日海滩', rate: 4.5, desc: '此书是坎贝尔利的精神自传...', cover: '/static/books/cover1.jpg' },
	{ id: 3, title: '深时之旅', rate: 4.8, desc: '这书讲述了...', cover: '/static/books/cover3.jpg' }
]);

const search = (res) => {
	console.log('Search:', res.value);
};

const input = (res) => {};

const goToDetail = (id) => {
	uni.navigateTo({ url: `/pages/book/detail?id=${id}` });
};

onMounted(() => {
	// 实际可以在这里调 getBookList 初始化数据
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
}

.section {
	margin-top: 20px;
}

.section-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 15px;
}

.section-header .title {
	font-size: 18px;
	font-weight: bold;
}

.section-header .more {
	font-size: 12px;
	color: #666;
	border: 1px solid #ccc;
	padding: 2px 10px;
	border-radius: 12px;
}

.recommend-scroll {
	width: 100%;
	white-space: nowrap;
}

.recommend-list {
	display: flex;
}

.recommend-item {
	display: inline-flex;
	flex-direction: column;
	align-items: center;
	margin-right: 15px;
	width: 120px;
}

.recommend-item .cover {
	width: 100px;
	height: 140px;
	border-radius: 8px;
	margin-bottom: 8px;
	background-color: #f0f0f0;
}

.recommend-item .book-title {
	font-size: 14px;
	font-weight: bold;
	text-align: center;
	width: 100%;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.recommend-item .author {
	font-size: 12px;
	color: #888;
	margin-top: 4px;
}

.hot-list {
	display: flex;
	flex-direction: column;
}

.hot-item {
	display: flex;
	align-items: flex-start;
	background-color: #f9f9f9;
	border-radius: 10px;
	padding: 10px;
	margin-bottom: 15px;
}

.hot-item .cover {
	width: 70px;
	height: 100px;
	border-radius: 6px;
	margin-right: 15px;
	flex-shrink: 0;
	background-color: #e0e0e0;
}

.hot-item .info {
	flex: 1;
	display: flex;
	flex-direction: column;
}

.info-top {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 10px;
}

.info-top .book-title {
	font-size: 15px;
	font-weight: bold;
}

.hot-item .desc {
	font-size: 12px;
	color: #666;
	line-height: 1.5;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 2;
	overflow: hidden;
}
</style>
