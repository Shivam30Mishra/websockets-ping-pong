import { WebSocketServer } from 'ws'

const wss = new WebSocketServer({port : 8080})

// event handler like node js had in express
wss.on("connection",function(socket){
  socket.send("hello");
  console.log("user connected")

  // setInterval(()=>{
  //   socket.send("The current price of solana is: "+ Math.random())
  // },500)

  socket.on("message",(e)=>{
    // console.log(e.toString())
    if(e.toString()=="ping"){
      socket.send("pong")
    }
  })
})

// checking the above code is corrected via using postman