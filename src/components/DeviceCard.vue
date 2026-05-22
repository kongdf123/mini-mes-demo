<template>
  <view class="device-card">
    <view class="title">
      {{ device.name }}
    </view>

    <view>
      Temperature: {{ device.temperature }}°C
    </view>

    <view>
      Humidity: {{ device.humidity }}%
    </view>

    <view>
      Status:
      <text :class="device.online ? 'online' : 'offline'">
        {{ device.online ? 'ONLINE' : 'OFFLINE' }}
      </text>
    </view>
  </view>
</template>

<script setup lang="ts">
import type { Device } from '@/types/device'

defineProps<{
  device: Device
}>()
</script>

<style scoped>
.device-card {
  padding: 20rpx;
  margin-bottom: 20rpx;
  border-radius: 12rpx;
  background: #ffffff;
}

.online {
  color: green;
}

.offline {
  color: red;
}
</style>