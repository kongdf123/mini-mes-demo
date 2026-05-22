import type { Device } from '@/types/device'

export class DeviceWebSocket {

  connect(
    onMessage: (device: Device) => void
  ) {

    uni.connectSocket({
      url: 'ws://192.168.3.9:8080',
      success() {
        console.log('connectSocket success')
      },
      fail(err) {
        console.error('connectSocket fail', err)
      }
    })

    uni.onSocketOpen(() => {
      console.log('WebSocket connected')
    })

    uni.onSocketMessage((res) => {
      console.log('Message received', res)

      const device = JSON.parse(
        res.data as string
      ) as Device

      onMessage(device)
    })

    uni.onSocketError((err) => {
      console.error('WebSocket error', err)
    })

    uni.onSocketClose(() => {
      console.log('WebSocket closed')
	  setTimeout(() => {
	    this.connect(onMessage)
	  }, 3000)
    })
  }

  send(data: unknown) {
    uni.sendSocketMessage({
      data: JSON.stringify(data)
    })
  }

  close() {
    uni.closeSocket({
      code: 1000,
      reason: 'Normal closure'
    })
  }
}

export const deviceWebSocket =
  new DeviceWebSocket()

// import type { Device } from '@/types/device'

// export class DeviceWebSocket {
//   private socket: UniApp.SocketTask | null = null

//   async connect(
//     onMessage: (device: Device) => void
//   ): Promise<void> {

//     this.socket = await uni.connectSocket({
//       url: 'ws://192.168.3.9:8080'
//     }) as unknown as UniApp.SocketTask

//     this.socket.onOpen(() => {
//       console.log('WebSocket connected')
//     })

//     this.socket.onMessage((res) => {
//       const device = JSON.parse(
//         res.data as string
//       ) as Device

//       onMessage(device)
//     })

//     this.socket.onClose(() => {
//       console.log('WebSocket closed')
//     })

//     this.socket.onError((err) => {
//       console.error(err)
//     })
//   }

//   send(data: unknown) {
//     this.socket?.send({
//       data: JSON.stringify(data)
//     })
//   }

//   close() {
//     this.socket?.close({
//       code: 1000,
//       reason: 'Normal closure'
//     })
//   }
// }

// export const deviceWebSocket =
//   new DeviceWebSocket()