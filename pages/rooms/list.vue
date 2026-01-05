<template>
  <view class="container">
    <view class="search-bar">
      <input class="search-input" placeholder="输入房间号搜索" v-model="searchKeyword" @input="onSearch" />
    </view>

    <scroll-view scroll-y="true" class="room-list">
      <view v-for="room in filteredRooms" :key="room.roomNo" class="room-card" @tap="editRoom(room)">
        <view class="room-header">
          <text class="room-no">{{ room.roomNo }}</text>
          <text :class="['room-status', getStatusClass(room.roomStatus)]">{{ room.roomStatus }}</text>
        </view>
        <view class="room-body">
          <view class="room-info-row">
            <text class="label">类型：</text>
            <text class="value">{{ room.roomType?.roomTypeName || '未知' }}</text>
          </view>
          <view class="room-info-row">
            <text class="label">楼层：</text>
            <text class="value">{{ room.roomFloor }}层</text>
          </view>
          <view class="room-info-row">
            <text class="label">价格：</text>
            <text class="value price">￥{{ room.roomType?.roomPrice || 0 }}</text>
          </view>
        </view>
      </view>
    </scroll-view>

    <view class="fab" @tap="addRoom">
      <text class="fab-icon">+</text>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import request from '@/utils/request';

const rooms = ref([]);
const searchKeyword = ref('');

const fetchRooms = async () => {
  try {
    const res = await request({ url: '/rooms/' });
    rooms.value = res;
  } catch (e) {
    console.error(e);
  }
};

const filteredRooms = computed(() => {
  if (!searchKeyword.value) return rooms.value;
  return rooms.value.filter(room => room.roomNo.includes(searchKeyword.value));
});

const getStatusClass = (status) => {
  switch (status) {
    case '空闲': return 'status-free';
    case '占用': return 'status-occupied';
    case '维修': return 'status-repair';
    default: return '';
  }
};

const editRoom = (room) => {
  uni.navigateTo({
    url: `/pages/rooms/edit?roomNo=${room.roomNo}`,
    success: (res) => {
      // 通过 eventChannel 向被打开页面传送数据
      res.eventChannel.emit('acceptDataFromOpenerPage', { data: room });
    }
  });
};

const addRoom = () => {
  uni.navigateTo({
    url: '/pages/rooms/edit'
  });
};

onMounted(() => {
  fetchRooms();
  // 监听编辑页面的刷新事件
  uni.$on('refreshRoomList', () => {
    fetchRooms();
  });
});

// 组件销毁时移除监听
import { onUnmounted } from 'vue';
onUnmounted(() => {
  uni.$off('refreshRoomList');
});
</script>

<style scoped>
.container {
  padding: 30rpx;
  background-color: #f0f2f9;
  min-height: 100vh;
}

.search-bar {
  background-color: #fff;
  padding: 24rpx 30rpx;
  border-radius: 24rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 15rpx rgba(108, 92, 231, 0.05);
  display: flex;
  align-items: center;
}

.search-input {
  font-size: 28rpx;
  color: #2d3436;
  width: 100%;
}

.room-list {
  height: calc(100vh - 180rpx);
}

.room-card {
  background-color: #fff;
  border-radius: 28rpx;
  padding: 30rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 8rpx 20rpx rgba(108, 92, 231, 0.08);
  border: 1rpx solid rgba(108, 92, 231, 0.05);
}

.room-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24rpx;
  border-bottom: 2rpx solid #f0f2f9;
  padding-bottom: 16rpx;
}

.room-no {
  font-size: 36rpx;
  font-weight: bold;
  color: #2d3436;
}

.room-status {
  font-size: 24rpx;
  padding: 6rpx 20rpx;
  border-radius: 100rpx;
  font-weight: 500;
}

.status-free { 
  background: rgba(85, 239, 196, 0.15); 
  color: #00b894; 
}
.status-occupied { 
  background: rgba(108, 92, 231, 0.1); 
  color: #6c5ce7; 
}
.status-repair { 
  background: rgba(255, 118, 117, 0.1); 
  color: #ff7675; 
}

.room-body {
  padding: 0 4rpx;
}

.room-info-row {
  display: flex;
  margin-bottom: 12rpx;
  font-size: 28rpx;
  align-items: center;
}

.label {
  color: #636e72;
  width: 110rpx;
}

.value {
  color: #2d3436;
  font-weight: 500;
}

.price {
  color: #6c5ce7;
  font-size: 32rpx;
  font-weight: bold;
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
  transition: transform 0.2s ease;
}

.fab:active {
  transform: scale(0.9);
}

.fab-icon {
  color: #fff;
  font-size: 64rpx;
  font-weight: 300;
}
</style>
