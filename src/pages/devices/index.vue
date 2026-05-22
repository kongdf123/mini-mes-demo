<template>
	<view class="container">
		<DeviceCard v-for="device in deviceStore.devices" :key="device.id" :device="device" />
	</view>
</template>

<script setup lang="ts">
	import { onMounted } from 'vue'

	import DeviceCard from '@/components/DeviceCard.vue'
	import { useDeviceStore } from '@/store/deviceStore'
	import { deviceWebSocket } from '../../services/websocket'

	const deviceStore = useDeviceStore()

	onMounted(() => {
		deviceStore.loadDevices()

		deviceWebSocket.connect((device) => {
			deviceStore.updateDevice(device)
		})
	})
</script>

<style scoped>
	.container {
		padding: 20rpx;
	}
</style>