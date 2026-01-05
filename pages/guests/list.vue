<template>
  <view class="container">
    <view class="search-bar">
      <input class="search-input" placeholder="姓名/手机号/身份证号" v-model="keyword" @confirm="handleSearch" />
      <button class="btn-search" @tap="handleSearch">搜索</button>
    </view>

    <scroll-view scroll-y="true" class="list-container">
      <view v-for="guest in guests" :key="guest.guestId" class="guest-card">
        <view class="card-header">
          <text class="guest-name">{{ guest.guestName }}</text>
          <text class="guest-gender">{{ guest.guestGender }}</text>
        </view>
        <view class="card-body">
          <view class="info-row">
            <text class="label">手机号:</text>
            <text class="value">{{ guest.phoneNum || '未录入' }}</text>
          </view>
          <view class="info-row">
            <text class="label">身份证:</text>
            <text class="value">{{ guest.idCard }}</text>
          </view>
          <view class="info-row">
            <text class="label">地址:</text>
            <text class="value">{{ guest.address || '未录入' }}</text>
          </view>
          <view class="info-row">
            <text class="label">最后入住:</text>
            <text class="value">{{ formatDate(guest.checkInTime) }}</text>
          </view>
        </view>
      </view>
      <view v-if="guests.length === 0" class="empty-tip">暂无宾客数据</view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import request from '@/utils/request';

const guests = ref([]);
const keyword = ref('');

const fetchGuests = async () => {
  try {
    let url = '/guests/';
    if (keyword.value) {
      url = `/business/search/guests?keyword=${keyword.value}`;
    }
    const res = await request({ url });
    guests.value = res;
  } catch (e) {
    console.error(e);
  }
};

const handleSearch = () => {
  fetchGuests();
};

const formatDate = (dateStr) => {
  if (!dateStr) return '-';
  const date = new Date(dateStr);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

onMounted(() => {
  fetchGuests();
});
</script>

<style scoped>
.container {
  padding: 30rpx;
  background-color: #f0f2f9;
  min-height: 100vh;
}

.search-bar {
  display: flex;
  background-color: #fff;
  padding: 24rpx 30rpx;
  border-radius: 24rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 15rpx rgba(108, 92, 231, 0.05);
  align-items: center;
}

.search-input {
  flex: 1;
  font-size: 28rpx;
  color: #2d3436;
}

.btn-search {
  margin-left: 20rpx;
  background: linear-gradient(135deg, #a29bfe, #6c5ce7);
  color: #fff;
  font-size: 26rpx;
  height: 64rpx;
  line-height: 64rpx;
  padding: 0 30rpx;
  border-radius: 12rpx;
  box-shadow: 0 4rpx 10rpx rgba(108, 92, 231, 0.2);
}

.list-container {
  height: calc(100vh - 180rpx);
}

.guest-card {
  background-color: #fff;
  border-radius: 28rpx;
  padding: 30rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 8rpx 20rpx rgba(108, 92, 231, 0.08);
  border: 1rpx solid rgba(108, 92, 231, 0.05);
}

.card-header {
  display: flex;
  align-items: center;
  margin-bottom: 24rpx;
  border-bottom: 2rpx solid #f0f2f9;
  padding-bottom: 16rpx;
}

.guest-name {
  font-size: 34rpx;
  font-weight: bold;
  color: #2d3436;
  margin-right: 20rpx;
}

.guest-gender {
  font-size: 24rpx;
  color: #a29bfe;
  background: rgba(162, 155, 254, 0.1);
  padding: 4rpx 16rpx;
  border-radius: 100rpx;
}

.info-row {
  display: flex;
  margin-bottom: 12rpx;
  font-size: 26rpx;
  align-items: center;
}

.label {
  color: #636e72;
  width: 150rpx;
}

.value {
  color: #2d3436;
  font-weight: 500;
}

.empty-tip {
  text-align: center;
  color: #a29bfe;
  padding-top: 100rpx;
  font-size: 28rpx;
  opacity: 0.8;
}
</style>
