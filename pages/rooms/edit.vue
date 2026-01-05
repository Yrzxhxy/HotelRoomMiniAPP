<template>
  <view class="container">
    <form @submit="handleSubmit">
      <view class="form-group">
        <text class="label">房间号</text>
        <input name="roomNo" class="input" placeholder="请输入房间号" v-model="form.roomNo" :disabled="isEdit" />
      </view>

      <view class="form-group">
        <text class="label">房型</text>
        <picker :range="roomTypes" range-key="roomTypeName" @change="handleTypeChange">
          <view class="picker-value">
            {{ getRoomTypeName() || '请选择房型' }}
          </view>
        </picker>
      </view>

      <view class="form-group">
        <text class="label">楼层</text>
        <input name="roomFloor" type="number" class="input" placeholder="请输入楼层" v-model="form.roomFloor" />
      </view>

      <view class="form-group">
        <text class="label">床位数</text>
        <input name="roomBedCount" type="number" class="input" placeholder="请输入床位数" v-model="form.roomBedCount" />
      </view>

      <view class="form-group">
        <text class="label">状态</text>
        <picker :range="['空闲', '占用', '维修']" @change="handleStatusChange">
          <view class="picker-value">
            {{ form.roomStatus }}
          </view>
        </picker>
      </view>

      <button form-type="submit" class="btn-submit">{{ isEdit ? '保存修改' : '立即录入' }}</button>
      <button v-if="isEdit" class="btn-delete" @tap="handleDelete">删除房间</button>
    </form>
  </view>
</template>

<script setup>
import { ref, onMounted, getCurrentInstance } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import request from '@/utils/request';

const form = ref({
  roomNo: '',
  roomTypeId: '',
  roomFloor: 1,
  roomBedCount: 1,
  roomStatus: '空闲'
});

const isEdit = ref(false);
const roomTypes = ref([]);

// 获取当前实例以访问 eventChannel
const instance = getCurrentInstance();

const fetchRoomTypes = async () => {
  try {
    const res = await request({ url: '/rooms/room-types/' });
    roomTypes.value = res;
  } catch (e) {
    console.error(e);
  }
};

const getRoomTypeName = () => {
  const type = roomTypes.value.find(t => t.roomTypeId === form.value.roomTypeId);
  return type ? type.roomTypeName : '';
};

const handleTypeChange = (e) => {
  const index = e.detail.value;
  form.value.roomTypeId = roomTypes.value[index].roomTypeId;
};

const handleStatusChange = (e) => {
  const statuses = ['空闲', '占用', '维修'];
  form.value.roomStatus = statuses[e.detail.value];
};

const handleSubmit = async () => {
  if (!form.value.roomNo || !form.value.roomTypeId) {
    uni.showToast({ title: '请填写必填项', icon: 'none' });
    return;
  }

  try {
    if (isEdit.value) {
      // 实际上后端可能没有 PUT 接口，根据 models.py 来看
      // 这里的逻辑需要根据后端接口调整，如果没有 PUT，可能需要先删后加或者后端补充
      uni.showToast({ title: '后端暂未提供更新接口', icon: 'none' });
    } else {
      await request({
        url: '/rooms/',
        method: 'POST',
        data: form.value
      });
      uni.showToast({ title: '录入成功' });
      
      // 触发上一页刷新
      uni.$emit('refreshRoomList');
      
      setTimeout(() => uni.navigateBack(), 1500);
    }
  } catch (e) {
    console.error(e);
  }
};

const handleDelete = async () => {
  uni.showModal({
    title: '确认删除',
    content: '确定要删除该房间吗？',
    success: async (res) => {
      if (res.confirm) {
        try {
          // 后端也需要提供 DELETE 接口
          uni.showToast({ title: '后端暂未提供删除接口', icon: 'none' });
        } catch (e) {
          console.error(e);
        }
      }
    }
  });
};

onLoad((options) => {
  if (options.roomNo) {
    isEdit.value = true;
    form.value.roomNo = options.roomNo;
    
    // 从列表页通过 eventChannel 获取数据
    const eventChannel = instance.proxy.getOpenerEventChannel();
    if (eventChannel && eventChannel.on) {
      eventChannel.on('acceptDataFromOpenerPage', (data) => {
        const room = data.data;
        form.value = {
          roomNo: room.roomNo,
          roomTypeId: room.roomTypeId,
          roomFloor: room.roomFloor,
          roomBedCount: room.roomBedCount,
          roomStatus: room.roomStatus
        };
      });
    }
  }
});

onMounted(() => {
  fetchRoomTypes();
});
</script>

<style scoped>
.container {
  padding: 40rpx;
  background-color: #f0f2f9;
  min-height: 100vh;
}

form {
  background-color: #fff;
  padding: 40rpx;
  border-radius: 32rpx;
  box-shadow: 0 8rpx 30rpx rgba(108, 92, 231, 0.1);
  display: block;
}

.form-group {
  margin-bottom: 30rpx;
}

.label {
  display: block;
  font-size: 26rpx;
  color: #636e72;
  margin-bottom: 12rpx;
  font-weight: 500;
  padding-left: 4rpx;
}

.input, .picker-value {
  width: 100%;
  height: 88rpx;
  background-color: #f8f9fa;
  border: 2rpx solid #f0f2f9;
  border-radius: 16rpx;
  padding: 0 24rpx;
  box-sizing: border-box;
  font-size: 28rpx;
  display: flex;
  align-items: center;
  transition: all 0.3s ease;
  color: #2d3436;
}

.input:focus {
  border-color: #a29bfe;
  background-color: #fff;
}

.btn-submit {
  background: linear-gradient(135deg, #a29bfe, #6c5ce7);
  color: #fff;
  margin-top: 60rpx;
  border-radius: 20rpx;
  height: 90rpx;
  line-height: 90rpx;
  font-size: 32rpx;
  font-weight: bold;
  box-shadow: 0 8rpx 20rpx rgba(108, 92, 231, 0.3);
  border: none;
}

.btn-delete {
  background-color: #fff;
  color: #ff7675;
  margin-top: 30rpx;
  border-radius: 20rpx;
  height: 80rpx;
  line-height: 80rpx;
  font-size: 28rpx;
  border: 2rpx solid #fab1a0;
}

.btn-submit:active, .btn-delete:active {
  transform: scale(0.98);
  opacity: 0.9;
}
</style>
