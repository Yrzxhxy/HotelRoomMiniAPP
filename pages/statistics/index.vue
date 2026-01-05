<template>
  <view class="container">
    <view class="tabs">
      <view :class="['tab-item', activeTab === 'occupancy' ? 'active' : '']" @tap="activeTab = 'occupancy'">入住率统计</view>
      <view :class="['tab-item', activeTab === 'revenue' ? 'active' : '']" @tap="activeTab = 'revenue'">年度收入</view>
    </view>

    <!-- 1 & 3: 入住情况与入住率统计 -->
    <view v-if="activeTab === 'occupancy'" class="stat-section">
      <view class="date-picker-group">
        <picker mode="date" :value="startDate" @change="onStartDateChange">
          <view class="picker-btn">{{ startDate || '开始日期' }}</view>
        </picker>
        <text class="separator">至</text>
        <picker mode="date" :value="endDate" @change="onEndDateChange">
          <view class="picker-btn">{{ endDate || '结束日期' }}</view>
        </picker>
        <button class="btn-search" size="mini" @tap="fetchOccupancyStats">查询</button>
      </view>

      <view class="chart-card">
        <view class="table-header">
          <text class="th flex2">房型</text>
          <text class="th">总房数</text>
          <text class="th">已入住</text>
          <text class="th">入住率</text>
        </view>
        <view v-for="(item, index) in occupancyStats" :key="index" class="table-row">
          <text class="td flex2">{{ item.roomTypeName }}</text>
          <text class="td">{{ item.totalRoomCount }}</text>
          <text class="td">{{ item.occupiedRoomCount }}</text>
          <text class="td highlight">{{ item.occupancyRate }}%</text>
        </view>
        <view v-if="occupancyStats.length === 0" class="empty-tip">暂无数据</view>
      </view>
    </view>

    <!-- 2: 年度收入统计 -->
    <view v-if="activeTab === 'revenue'" class="stat-section">
      <view class="year-picker-group">
        <picker mode="date" fields="year" :value="selectedYear.toString()" @change="onYearChange">
          <view class="picker-btn">{{ selectedYear }} 年</view>
        </picker>
        <button class="btn-search" size="mini" @tap="fetchRevenueStats">统计</button>
      </view>

      <view class="revenue-summary" v-if="revenueStats.length > 0">
        <view class="total-box">
          <text class="total-label">年度总收入</text>
          <text class="total-value">￥{{ totalAnnualRevenue }}</text>
        </view>
      </view>

      <view class="chart-card">
        <view class="table-header">
          <text class="th">月份</text>
          <text class="th">接待人数</text>
          <text class="th flex2">月收入</text>
        </view>
        <view v-for="(item, index) in revenueStats" :key="index" class="table-row">
          <text class="td">{{ item.month }}月</text>
          <text class="td">{{ item.guestCount }}人</text>
          <text class="td flex2 highlight">￥{{ item.monthlyRevenue }}</text>
        </view>
        <view v-if="revenueStats.length === 0" class="empty-tip">暂无数据</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import request from '@/utils/request';

const activeTab = ref('occupancy');
const startDate = ref(new Date(new Date().setDate(new Date().getDate() - 30)).toISOString().split('T')[0]);
const endDate = ref(new Date().toISOString().split('T')[0]);
const selectedYear = ref(new Date().getFullYear());

const occupancyStats = ref([]);
const revenueStats = ref([]);

const totalAnnualRevenue = computed(() => {
  return revenueStats.value.reduce((sum, item) => sum + parseFloat(item.monthlyRevenue), 0).toFixed(2);
});

const onStartDateChange = (e) => { startDate.value = e.detail.value; };
const onEndDateChange = (e) => { endDate.value = e.detail.value; };
const onYearChange = (e) => { selectedYear.value = parseInt(e.detail.value); };

const fetchOccupancyStats = async () => {
  try {
    uni.showLoading({ title: '统计中...' });
    const res = await request({
      url: `/business/statistics/occupancy-rate?start_date=${startDate.value}&end_date=${endDate.value}`
    });
    occupancyStats.value = res;
  } catch (e) {
    console.error(e);
  } finally {
    uni.hideLoading();
  }
};

const fetchRevenueStats = async () => {
  try {
    uni.showLoading({ title: '统计中...' });
    const res = await request({
      url: `/business/statistics/annual-revenue?year=${selectedYear.value}`
    });
    revenueStats.value = res;
  } catch (e) {
    console.error(e);
  } finally {
    uni.hideLoading();
  }
};

onMounted(() => {
  fetchOccupancyStats();
  fetchRevenueStats();
});
</script>

<style scoped>
.container {
  padding: 30rpx;
  background-color: #f0f2f9;
  min-height: 100vh;
}

/* 顶部选项卡样式 */
.tabs {
  display: flex;
  background-color: #fff;
  border-radius: 24rpx;
  margin-bottom: 40rpx;
  padding: 10rpx;
  box-shadow: 0 8rpx 20rpx rgba(162, 155, 254, 0.15);
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 20rpx 0;
  font-size: 28rpx;
  color: #a29bfe;
  border-radius: 18rpx;
  transition: all 0.3s ease;
}

.tab-item.active {
  background: linear-gradient(135deg, #a29bfe, #6c5ce7);
  color: #fff;
  font-weight: bold;
  box-shadow: 0 4rpx 12rpx rgba(108, 92, 231, 0.3);
}

.stat-section {
  animation: fadeIn 0.4s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20rpx); }
  to { opacity: 1; transform: translateY(0); }
}

/* 选择器组样式 */
.date-picker-group, .year-picker-group {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #fff;
  padding: 24rpx 30rpx;
  border-radius: 24rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 15rpx rgba(0, 0, 0, 0.03);
}

.picker-btn {
  font-size: 26rpx;
  color: #6c5ce7;
  padding: 12rpx 24rpx;
  background-color: #f3f0ff;
  border-radius: 12rpx;
  border: 1rpx solid rgba(162, 155, 254, 0.2);
}

.separator {
  margin: 0 15rpx;
  color: #a29bfe;
  font-size: 24rpx;
}

.btn-search {
  background: linear-gradient(135deg, #a29bfe, #6c5ce7);
  color: #fff;
  margin: 0;
  padding: 0 30rpx;
  height: 64rpx;
  line-height: 64rpx;
  border-radius: 12rpx;
  font-size: 26rpx;
  box-shadow: 0 4rpx 10rpx rgba(108, 92, 231, 0.2);
}

/* 数据卡片样式 */
.chart-card {
  background-color: #fff;
  border-radius: 24rpx;
  padding: 30rpx;
  box-shadow: 0 8rpx 25rpx rgba(0, 0, 0, 0.04);
}

.table-header {
  display: flex;
  padding: 20rpx 0;
  border-bottom: 2rpx solid #f0f2f9;
  margin-bottom: 10rpx;
}

.th {
  flex: 1;
  text-align: center;
  font-size: 24rpx;
  font-weight: bold;
  color: #6c5ce7;
  text-transform: uppercase;
  letter-spacing: 1rpx;
}

.table-row {
  display: flex;
  padding: 28rpx 0;
  border-bottom: 1rpx solid #f8f9ff;
  align-items: center;
}

.table-row:last-child {
  border-bottom: none;
}

.td {
  flex: 1;
  text-align: center;
  font-size: 26rpx;
  color: #4a4a4a;
}

.flex2 { flex: 2; }

.highlight {
  color: #6c5ce7;
  font-weight: bold;
  font-family: 'Arial';
}

.empty-tip {
  text-align: center;
  padding: 80rpx 0;
  color: #a29bfe;
  font-size: 26rpx;
}

/* 收入汇总卡片 */
.revenue-summary {
  margin-bottom: 30rpx;
}

.total-box {
  background: linear-gradient(135deg, #a29bfe, #6c5ce7);
  padding: 50rpx;
  border-radius: 30rpx;
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 0 10rpx 30rpx rgba(108, 92, 231, 0.35);
  position: relative;
  overflow: hidden;
}

.total-box::before {
  content: '';
  position: absolute;
  top: -50rpx;
  right: -50rpx;
  width: 200rpx;
  height: 200rpx;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
}

.total-label {
  font-size: 26rpx;
  opacity: 0.85;
  margin-bottom: 15rpx;
  letter-spacing: 2rpx;
}

.total-value {
  font-size: 56rpx;
  font-weight: bold;
  text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.1);
}
</style>
