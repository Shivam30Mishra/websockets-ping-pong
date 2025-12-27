import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useRef, useState, useEffect } from "react";
function App() {
    const inputRef = useRef();
    const [socket, setSocket] = useState();
    //creating the websocket connection after rendering the app component
    useEffect(() => {
        const ws = new WebSocket('ws://localhost:8080');
        if (ws)
            console.log("connected to backend");
        setSocket(ws);
    });
    function sendMessage() {
        if (!socket)
            return;
        const message = inputRef.current.value;
        socket.send(message);
    }
    return (_jsxs(_Fragment, { children: [_jsx("input", { ref: inputRef, type: "text", placeholder: "Messaage...." }), _jsx("button", { onClick: sendMessage, children: "Send" })] }));
}
export default App;
//# sourceMappingURL=App.js.map