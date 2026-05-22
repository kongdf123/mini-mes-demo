import type { Device } from '@/types/device'

export const mockDevices: Device[] = [
  {
    id: 1,
    name: 'Pump-01',
    temperature: 26,
    humidity: 45,
    online: true,
    battery: 88,
    lastUpdate: '2026-05-22 09:30:00'
  },
  {
    id: 2,
    name: 'Motor-02',
    temperature: 78,
    humidity: 30,
    online: false,
    battery: 20,
    lastUpdate: '2026-05-22 09:20:00'
  }
]