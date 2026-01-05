<template>
	<view class="container">
		<view class="header">
			<text class="title">酒店客房管理系统</text>
			<text class="subtitle">欢迎回来，管理员</text>
		</view>

		<view class="stats-card">
			<view class="card-header">
				<text class="card-title">今日概览</text>
				<text class="date">{{ today }}</text>
			</view>
			<view class="stats-grid">
				<view class="stats-item">
					<text class="stats-num">{{ occupancyRate }}%</text>
					<text class="stats-label">整体入住率</text>
				</view>
				<view class="stats-item">
					<text class="stats-num">{{ freeRoomsCount }}</text>
					<text class="stats-label">剩余空房</text>
				</view>
			</view>
		</view>

		<view class="quick-actions">
			<text class="section-title">快捷入口</text>
			<view class="action-grid">
				<view class="action-item" @tap="navigateTo('/pages/business/checkin')">
					<view class="action-icon checkin">入</view>
					<text>办理入住</text>
				</view>
				<view class="action-item" @tap="navigateTo('/pages/rooms/list')">
					<view class="action-icon rooms">房</view>
					<text>房态查询</text>
				</view>
				<view class="action-item" @tap="navigateTo('/pages/guests/list')">
					<view class="action-icon guests">客</view>
					<text>宾客查询</text>
				</view>
				<view class="action-item" @tap="navigateTo('/pages/business/list')">
					<view class="action-icon records">历</view>
					<text>入住记录</text>
				</view>
				<view class="action-item" @tap="navigateTo('/pages/statistics/index')">
					<view class="action-icon stats">统</view>
					<text>数据统计</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import {
	ref,
	onUnmounted
} from 'vue';
import {
	onShow,
	onLoad
} from '@dcloudio/uni-app';

import request from '@/utils/request';

const today = ref(new Date().toLocaleDateString());
const occupancyRate = ref(0);
const freeRoomsCount = ref(0);

const fetchStats = async () => {
	try {
		// 获取实时房态统计 (用于同步显示剩余空房和当前入住率)
		const roomStats = await request({
			url: '/rooms/stats/summary'
		});
		
		if (roomStats) {
			// 1. 更新剩余空房数量
			freeRoomsCount.value = roomStats.free;
			
			// 2. 计算当前实时入住率 (已占用房间 / 总房间数)
			const total = roomStats.total || 0;
			const occupied = roomStats.occupied || 0;
			occupancyRate.value = total > 0 ? Math.round((occupied / total) * 100) : 0;
		}
	} catch (e) {
		console.error('获取统计数据失败:', e);
	}
};

const navigateTo = (url) => {
	uni.navigateTo({
		url
	});
};

onLoad(() => {
	// 监听全局刷新事件
	uni.$on('refreshStats', () => {
		console.log('收到刷新指令，更新概览数据');
		fetchStats();
	});
});

onShow(() => {
	fetchStats();
});

onUnmounted(() => {
	// 移除监听
	uni.$off('refreshStats');
});
</script>

<style scoped>
.container {
	padding: 30rpx;
	background-color: #f0f2f9;
	min-height: 100vh;
}

.header {
	margin-bottom: 40rpx;
	padding: 20rpx 0;
}

.title {
	font-size: 44rpx;
	font-weight: bold;
	color: #2d3436;
	display: block;
	margin-bottom: 10rpx;
}

.subtitle {
	font-size: 26rpx;
	color: #6c5ce7;
	opacity: 0.8;
}

.stats-card {
	background: linear-gradient(135deg, #a29bfe, #6c5ce7);
	padding: 40rpx;
	border-radius: 32rpx;
	color: #fff;
	box-shadow: 0 12rpx 30rpx rgba(108, 92, 231, 0.3);
	margin-bottom: 50rpx;
	position: relative;
	overflow: hidden;
}

.stats-card::after {
	content: '';
	position: absolute;
	bottom: -40rpx;
	right: -40rpx;
	width: 150rpx;
	height: 150rpx;
	background: rgba(255, 255, 255, 0.15);
	border-radius: 50%;
}

.stats-card::before {
	content: '';
	position: absolute;
	top: -20rpx;
	left: -20rpx;
	width: 100rpx;
	height: 100rpx;
	background: rgba(255, 255, 255, 0.1);
	border-radius: 50%;
}

.card-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 30rpx;
}

.card-title {
	font-size: 30rpx;
	font-weight: bold;
	opacity: 0.95;
}

.date {
	font-size: 24rpx;
	opacity: 0.8;
}

.stats-grid {
	display: flex;
	justify-content: space-around;
}

.stats-item {
	text-align: center;
}

.stats-num {
	font-size: 52rpx;
	font-weight: bold;
	display: block;
	text-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.1);
}

.stats-label {
	font-size: 24rpx;
	opacity: 0.9;
	margin-top: 8rpx;
}

.quick-actions {
	margin-top: 40rpx;
}

.section-title {
	font-size: 32rpx;
	font-weight: bold;
	color: #2d3436;
	margin-bottom: 30rpx;
	display: block;
	padding-left: 10rpx;
	border-left: 8rpx solid #6c5ce7;
}

.action-grid {
	display: grid;
	grid-template-columns: repeat(2, 1fr);
	gap: 24rpx;
}

.action-item {
	background-color: #ffffff;
	padding: 40rpx 30rpx;
	border-radius: 28rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
	box-shadow: 0 8rpx 20rpx rgba(108, 92, 231, 0.08);
	transition: all 0.2s ease;
}

.action-item:active {
	transform: scale(0.95);
	box-shadow: 0 4rpx 10rpx rgba(108, 92, 231, 0.05);
}

.action-icon {
	width: 100rpx;
	height: 100rpx;
	border-radius: 32rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	color: #fff;
	font-size: 44rpx;
	margin-bottom: 24rpx;
	box-shadow: 0 8rpx 16rpx rgba(108, 92, 231, 0.2);
}

.action-item text {
	font-size: 28rpx;
	color: #2d3436;
	font-weight: 500;
}

/* 统一使用紫色系渐变，但保持色调差异以区分功能 */
.checkin { background: linear-gradient(135deg, #a29bfe, #6c5ce7); }
.rooms { background: linear-gradient(135deg, #81ecec, #00cec9); }
.guests { background: linear-gradient(135deg, #74b9ff, #0984e3); }
.records { background: linear-gradient(135deg, #fab1a0, #ff7675); }
.stats { background: linear-gradient(135deg, #d63031, #e17055); }

/* 重新调整配色以符合淡紫色偏蓝主题 */
.checkin { background: linear-gradient(135deg, #a29bfe, #6c5ce7); }
.rooms { background: linear-gradient(135deg, #9b59b6, #8e44ad); }
.guests { background: linear-gradient(135deg, #54a0ff, #2e86de); }
.records { background: linear-gradient(135deg, #48dbfb, #0abde3); }
.stats { background: linear-gradient(135deg, #6c5ce7, #341f97); }
</style>