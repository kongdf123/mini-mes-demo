import http from 'http'
import { WebSocketServer } from 'ws'

const server = http.createServer()

const wss = new WebSocketServer({
  server
})

wss.on('connection', (ws) => {
  console.log('Client connected')

  setInterval(() => {
    ws.send(JSON.stringify({
      id: 1,
      name: 'Pump-01',
      temperature: Math.floor(Math.random() * 100),
      humidity: Math.floor(Math.random() * 100),
      online: true,
      battery: 80,
      lastUpdate: new Date().toISOString()
    }))
  }, 2000)
})

server.listen(8080, '0.0.0.0', () => {
  console.log('WebSocket server started')
})

// import { WebSocketServer } from 'ws'

// const wss = new WebSocketServer({
//   port: 8080
// })

// console.log('WebSocket server started')

// setInterval(() => {
//   const data = {
//     id: 1,
//     name: 'Pump-01',
//     temperature: Math.floor(Math.random() * 100),
//     humidity: Math.floor(Math.random() * 100),
//     online: true,
//     battery: 80,
//     lastUpdate: new Date().toISOString()
//   }

//   wss.clients.forEach(client => {
//     client.send(JSON.stringify(data))
//   })
// }, 2000)