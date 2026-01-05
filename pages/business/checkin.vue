<template>
  <view class="container">
    <form @submit="handleSubmit">
      <view class="form-group">
        <text class="label">姓名</text>
        <input name="guestName" class="input" placeholder="请输入姓名" v-model="form.guestName" />
      </view>

      <view class="form-group">
        <text class="label">性别</text>
        <radio-group @change="e => form.guestGender = e.detail.value">
          <label class="radio-label"><radio value="男" :checked="form.guestGender === '男'" />男</label>
          <label class="radio-label"><radio value="女" :checked="form.guestGender === '女'" />女</label>
        </radio-group>
      </view>

      <view class="form-group">
        <text class="label">年龄</text>
        <input name="guestAge" type="number" class="input" placeholder="请输入年龄" v-model="form.guestAge" />
      </view>

      <view class="form-group">
        <text class="label">身份证号</text>
        <input name="idCard" class="input" placeholder="请输入身份证号" v-model="form.idCard" />
      </view>

      <view class="form-group">
        <text class="label">手机号</text>
        <input name="phoneNum" class="input" placeholder="请输入手机号" v-model="form.phoneNum" />
      </view>

      <view class="form-group">
        <text class="label">籍贯/来源</text>
        <input name="comeFrom" class="input" placeholder="请输入籍贯/来源" v-model="form.comeFrom" />
      </view>

      <view class="form-group">
        <text class="label">工作单位</text>
        <input name="workplace" class="input" placeholder="请输入工作单位" v-model="form.workplace" />
      </view>

      <view class="form-group">
        <text class="label">地址</text>
        <input name="address" class="input" placeholder="请输入地址" v-model="form.address" />
      </view>

      <view class="form-group">
        <text class="label">选择房间</text>
        <picker :range="availableRooms" range-key="roomNo" @change="handleRoomChange">
          <view class="picker-value">
            {{ form.roomNo ? '房间: ' + form.roomNo : '请选择房间' }}
          </view>
        </picker>
      </view>

      <view class="form-group">
        <text class="label">入住天数</text>
        <input name="stayDays" type="number" class="input" placeholder="请输入天数" v-model="form.stayDays" />
      </view>

      <view class="form-group">
        <text class="label">押金</text>
        <input name="depositMoney" type="digit" class="input" placeholder="请输入押金" v-model="form.depositMoney" />
      </view>

      <view class="form-group">
        <text class="label">备注</text>
        <textarea name="remark" class="textarea" placeholder="请输入备注" v-model="form.remark" />
      </view>

      <button form-type="submit" class="btn-submit">办理入住</button>
    </form>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import request from '@/utils/request';

const form = ref({
  guestName: '',
  guestGender: '男',
  guestAge: null,
  idCard: '',
  phoneNum: '',
  comeFrom: '',
  workplace: '',
  address: '',
  roomNo: '',
  stayDays: 1,
  depositMoney: 0,
  remark: ''
});

const availableRooms = ref([]);

const fetchAvailableRooms = async () => {
  try {
    const res = await request({ url: '/rooms/' });
    availableRooms.value = res.filter(r => r.roomStatus === '空闲');
  } catch (e) {
    console.error(e);
  }
};

const handleRoomChange = (e) => {
  const index = e.detail.value;
  form.value.roomNo = availableRooms.value[index].roomNo;
};

const handleSubmit = async () => {
  if (!form.value.guestName || !form.value.idCard || !form.value.roomNo) {
    uni.showToast({ title: '请填写必填项', icon: 'none' });
    return;
  }

  // 身份证格式验证 (18位)
  const idCardReg = /^\d{17}[\dXx]$/;
  if (!idCardReg.test(form.value.idCard)) {
    uni.showToast({ title: '身份证格式错误', icon: 'none' });
    return;
  }

  // 手机号格式验证 (11位)
  if (form.value.phoneNum) {
    const phoneReg = /^1[3-9]\d{9}$/;
    if (!phoneReg.test(form.value.phoneNum)) {
      uni.showToast({ title: '手机号格式错误', icon: 'none' });
      return;
    }
  }

  // 整理数据，确保类型正确
  const submitData = {
    ...form.value,
    stayDays: parseInt(form.value.stayDays) || 0,
    depositMoney: parseFloat(form.value.depositMoney) || 0,
    guestAge: form.value.guestAge ? parseInt(form.value.guestAge) : null,
    roomNo: form.value.roomNo.trim() // 确保去除空格
  };

  try {
    await request({
      url: '/guests/',
      method: 'POST',
      data: submitData
    });
    uni.showToast({ title: '办理成功' });
    
    // 发送全局刷新事件，通知首页等更新数据
    uni.$emit('refreshStats');
    
    setTimeout(() => {
      uni.navigateBack();
    }, 1500);
  } catch (e) {
    console.error('办理入住失败:', e);
  }
};

onMounted(() => {
  fetchAvailableRooms();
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

.radio-label {
  margin-right: 40rpx;
  font-size: 28rpx;
  color: #2d3436;
}

.textarea {
  width: 100%;
  height: 160rpx;
  background-color: #f8f9fa;
  border: 2rpx solid #f0f2f9;
  border-radius: 16rpx;
  padding: 24rpx;
  box-sizing: border-box;
  font-size: 28rpx;
  color: #2d3436;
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

.btn-submit:active {
  transform: scale(0.98);
  box-shadow: 0 4rpx 10rpx rgba(108, 92, 231, 0.2);
}
</style>
