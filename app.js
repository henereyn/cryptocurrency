const ws = new WebSocket('wss://stream.binance.com:9443/ws');
let params = ["btcusdt@ticker","ethusdt@ticker","bnbusdt@ticker","solusdt@ticker","xrpusdt@ticker"]
ws.onopen = function() {
    ws.send(JSON.stringify({ method: "SUBSCRIBE", params: params }));
};

ws.onmessage = function(event) {
    const data = JSON.parse(event.data);
    // console.log(data.s,data.P)
    document.getElementById(data.s).innerHTML = parseFloat(data.c).toFixed(2) + ' $USD';
    document.getElementById(data.s+'-diff').innerHTML = parseFloat(data.P).toFixed(2) + '%';
};
 ws.onclose = function() {
    setTimeout(()=>{
        ws = new WebSocket('wss://stream.binance.com:9443/ws')
    },5000)
 }
    
    
    
    
   
