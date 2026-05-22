export interface Device {
  id: number
  name: string
  temperature: number
  humidity: number
  online: boolean
  battery: number
  lastUpdate: string
}