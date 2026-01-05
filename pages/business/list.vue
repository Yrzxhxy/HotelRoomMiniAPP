<template>
  <view class="container">
    <view class="search-bar">
      <input class="search-input" confirm-type="search" placeholder="输入姓名/房号/身份证查询" v-model="searchKeyword" @confirm="handleSearch" />
      <icon type="search" size="18" class="search-icon" @tap="handleSearch" />
    </view>

    <view class="tabs">
      <view :class="['tab-item', activeTab === 'current' ? 'active' : '']" @tap="activeTab = 'current'">当前入住</view>
      <view :class="['tab-item', activeTab === 'history' ? 'active' : '']" @tap="activeTab = 'history'">历史记录</view>
    </view>

    <scroll-view scroll-y="true" class="list-container">
      <view v-for="guest in filteredGuests" :key="guest.guestId" class="guest-card" @tap="showDetail(guest)">
        <view class="card-header">
          <text class="guest-name">{{ guest.guestName }}</text>
          <text class="room-no">房间: {{ guest.roomNo }}</text>
        </view>
        <view class="card-body">
          <view class="info-row">
            <text class="label">入住时间:</text>
            <text class="value">{{ formatDate(guest.checkInTime) }}</text>
          </view>
          <view class="info-row" v-if="guest.checkOutTime">
            <text class="label">退房时间:</text>
            <text class="value">{{ formatDate(guest.checkOutTime) }}</text>
          </view>
          <view class="info-row">
            <text class="label">天数:</text>
            <text class="value">{{ guest.stayDays }}天 (￥{{ guest.roomPrice }}/晚)</text>
          </view>
          <view class="info-row">
            <text class="label">押金:</text>
            <text class="value">￥{{ guest.depositMoney }}</text>
          </view>
          <view class="info-row">
            <text class="label">{{ guest.checkOutTime ? '结算金额:' : '预计金额:' }}</text>
            <text class="value price">￥{{ calculateTotal(guest) }}</text>
          </view>
        </view>
        <view class="card-footer" v-if="!guest.checkOutTime">
          <button class="btn-checkout" size="mini" @tap.stop="handleCheckout(guest)">办理退房</button>
        </view>
      </view>
    </scroll-view>

    <!-- 费用明细弹窗 -->
    <view class="modal" v-if="detailVisible" @tap="detailVisible = false">
      <view class="modal-content" @tap.stop>
        <view class="modal-header">
          <text class="modal-title">住宿费用明细</text>
          <text class="modal-close" @tap="detailVisible = false">×</text>
        </view>
        <view class="modal-body" v-if="selectedGuestDetail">
          <view class="detail-item">
            <text class="detail-label">客人姓名</text>
            <text class="detail-value">{{ selectedGuestDetail.guestName }}</text>
          </view>
          <view class="detail-item">
            <text class="detail-label">房号/类型</text>
            <text class="detail-value">{{ selectedGuestDetail.roomNo }} ({{ selectedGuestDetail.roomTypeName }})</text>
          </view>
          <view class="detail-item">
            <text class="detail-label">缴纳押金</text>
            <text class="detail-value">￥{{ selectedGuestDetail.depositMoney }}</text>
          </view>
          <view class="detail-item">
            <text class="detail-label">实际入住天数</text>
            <text class="detail-value">{{ selectedGuestDetail.actualStayDays }} 天</text>
          </view>
          <view class="detail-item">
            <text class="detail-label">客房价格</text>
            <text class="detail-value">￥{{ selectedGuestDetail.roomPrice }} /晚</text>
          </view>
          <view class="detail-item">
            <text class="detail-label">实际住宿费</text>
            <text class="detail-value">￥{{ selectedGuestDetail.roomCost }}</text>
          </view>
          <view class="detail-divider"></view>
          <view class="detail-item highlight">
            <text class="detail-label">差额/余额 (退还)</text>
            <text class="detail-value price">￥{{ selectedGuestDetail.refundMoney }}</text>
          </view>
          <view class="detail-tips" v-if="!selectedGuestDetail.checkOutTime">
            * 提示：该客房尚未退房，以上为基于当前时间的预估数据
          </view>
        </view>
      </view>
    </view>
    
    <view class="fab" @tap="goToCheckin">
      <text class="fab-icon">+</text>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed, onUnmounted } from 'vue';
import request from '@/utils/request';

const guests = ref([]);
const activeTab = ref('current');
const searchKeyword = ref('');
const detailVisible = ref(false);
const selectedGuestDetail = ref(null);

const fetchGuests = async () => {
  try {
    const url = searchKeyword.value 
      ? `/business/search/guests?keyword=${searchKeyword.value}`
      : '/guests/';
    const res = await request({ url });
    guests.value = res;
  } catch (e) {
    console.error(e);
  }
};

const handleSearch = () => {
  fetchGuests();
};

const showDetail = async (guest) => {
  try {
    uni.showLoading({ title: '加载中' });
    const res = await request({ url: `/business/cost-detail/${guest.guestId}` });
    selectedGuestDetail.value = res;
    detailVisible.value = true;
  } catch (e) {
    console.error(e);
    uni.showToast({ title: '获取明细失败', icon: 'none' });
  } finally {
    uni.hideLoading();
  }
};

const filteredGuests = computed(() => {
  if (activeTab.value === 'current') {
    return guests.value.filter(g => !g.checkOutTime);
  } else {
    return guests.value.filter(g => g.checkOutTime);
  }
});

const formatDate = (dateStr) => {
  if (!dateStr) return '-';
  const date = new Date(dateStr);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
};

const calculateTotal = (guest) => {
  if (guest.checkOutTime) {
    // 已结账，显示实际房费
    return (parseFloat(guest.roomCost) || 0).toFixed(2);
  } else {
    // 未结账，显示：预计房费 (单价*天数) + 押金
    const stayCost = (parseFloat(guest.roomPrice) || 0) * (parseInt(guest.stayDays) || 0);
    const deposit = parseFloat(guest.depositMoney) || 0;
    return (stayCost + deposit).toFixed(2);
  }
};

const handleCheckout = (guest) => {
  uni.showModal({
    title: '确认退房',
    content: `确定要为 ${guest.guestName} (房间 ${guest.roomNo}) 办理退房吗？`,
    success: async (res) => {
      if (res.confirm) {
        try {
          await request({
            url: `/guests/${guest.guestId}/checkout`,
            method: 'POST'
          });
          uni.showToast({ title: '退房成功' });
          // 发送全局刷新事件
          uni.$emit('refreshStats');
          fetchGuests();
        } catch (e) {
          console.error(e);
        }
      }
    }
  });
};

const goToCheckin = () => {
  uni.navigateTo({ url: '/pages/business/checkin' });
};

onMounted(() => {
  fetchGuests();
  // 监听可能来自其他页面的刷新请求
  uni.$on('refreshStats', fetchGuests);
});

onUnmounted(() => {
  uni.$off('refreshStats', fetchGuests);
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
  align-items: center;
  background-color: #fff;
  padding: 24rpx 30rpx;
  border-radius: 24rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 15rpx rgba(108, 92, 231, 0.05);
}

.search-input {
  flex: 1;
  font-size: 28rpx;
  color: #2d3436;
}

.search-icon {
  padding: 10rpx;
  color: #6c5ce7;
}

.tabs {
  display: flex;
  background-color: #fff;
  border-radius: 20rpx;
  margin-bottom: 30rpx;
  padding: 8rpx;
  box-shadow: 0 4rpx 15rpx rgba(108, 92, 231, 0.05);
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 18rpx 0;
  font-size: 28rpx;
  color: #636e72;
  border-radius: 16rpx;
  transition: all 0.3s ease;
}

.tab-item.active {
  background: linear-gradient(135deg, #a29bfe, #6c5ce7);
  color: #fff;
  font-weight: bold;
  box-shadow: 0 4rpx 12rpx rgba(108, 92, 231, 0.3);
}

.list-container {
  height: calc(100vh - 220rpx);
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
  justify-content: space-between;
  margin-bottom: 24rpx;
  border-bottom: 2rpx solid #f0f2f9;
  padding-bottom: 16rpx;
  align-items: center;
}

.guest-name {
  font-size: 34rpx;
  font-weight: bold;
  color: #2d3436;
}

.room-no {
  font-size: 28rpx;
  color: #6c5ce7;
  font-weight: 500;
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

.price {
  color: #6c5ce7;
  font-size: 30rpx;
  font-weight: bold;
}

.card-footer {
  margin-top: 24rpx;
  display: flex;
  justify-content: flex-end;
}

.btn-checkout {
  background: linear-gradient(135deg, #a29bfe, #6c5ce7);
  color: #fff;
  border: none;
  border-radius: 100rpx;
  padding: 0 30rpx;
  height: 60rpx;
  line-height: 60rpx;
  font-size: 24rpx;
  box-shadow: 0 4rpx 10rpx rgba(108, 92, 231, 0.2);
}

/* Modal styles */
.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
  backdrop-filter: blur(4rpx);
}

.modal-content {
  background-color: #fff;
  width: 85%;
  border-radius: 32rpx;
  overflow: hidden;
  animation: modalFadeIn 0.3s ease;
}

@keyframes modalFadeIn {
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
}

.modal-header {
  padding: 30rpx 40rpx;
  background: linear-gradient(135deg, #a29bfe, #6c5ce7);
  color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-title {
  font-size: 32rpx;
  font-weight: bold;
}

.modal-close {
  font-size: 44rpx;
  opacity: 0.8;
}

.modal-body {
  padding: 40rpx;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 24rpx;
  font-size: 28rpx;
}

.detail-label {
  color: #636e72;
}

.detail-value {
  color: #2d3436;
  font-weight: 500;
}

.detail-divider {
  height: 2rpx;
  background-color: #f0f2f9;
  margin: 30rpx 0;
}

.highlight .detail-value {
  font-size: 36rpx;
}

.detail-tips {
  font-size: 22rpx;
  color: #a29bfe;
  margin-top: 30rpx;
  text-align: center;
}

.fab {
  position: fixed;
  right: 50rpx;
  bottom: 50rpx;
  width: 110rpx;
  height: 110rpx;
  background: linear-gradient(135deg, #a29bfe, #6c5ce7);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10rpx 25rpx rgba(108, 92, 231, 0.4);
}

.fab-icon {
  color: #fff;
  font-size: 64rpx;
  font-weight: 300;
}
</style>
