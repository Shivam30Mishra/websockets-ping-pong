import { useRef,useState,useEffect } from "react"

function App(){
  const inputRef = useRef();
  const [ socket,setSocket ] = useState();

  //creating the websocket connection after rendering the app component
  useEffect(()=>{
    const ws = new WebSocket('ws://localhost:8080')
    if(ws)console.log("connected to backend")
    setSocket(ws);

    ws.onmessage = (ev) => {
      alert(ev.data)
    }
    
    return () =>{
      ws.close();
    }
  },[])

  function sendMessage(){
    if(!socket)return
    const message = inputRef.current.value 
    socket.send(message)
  }

  return(
    <>
      <input ref={inputRef} type="text" placeholder="Messaage...." />
      <button onClick={ sendMessage }>Send</button>
    </>
  )
}
export default App;