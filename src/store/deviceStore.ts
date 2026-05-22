import { defineStore } from 'pinia'
import { ref } from 'vue'

import type { Device } from '@/types/device'
import { mockDevices } from '@/mock/devices'

export const useDeviceStore = defineStore('device', () => {
  const devices = ref<Device[]>([])

  const loadDevices = () => {
    devices.value = mockDevices
  }

  const updateDevice = (device: Device) => {
    const index = devices.value.findIndex(d => d.id === device.id)

    if (index !== -1) {
      devices.value[index] = device
    }
  }

  return {
    devices,
    loadDevices,
    updateDevice
  }
})