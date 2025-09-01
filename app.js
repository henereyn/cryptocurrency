
let ws_btc = new WebSocket('wss://stream.binance.com:9443/ws/btcusdt@ticker');
let ws_eth = new WebSocket('wss://stream.binance.com:9443/ws/ethusdt@ticker');
let ws_bnb = new WebSocket('wss://stream.binance.com:9443/ws/bnbusdt@ticker');
let ws_sol = new WebSocket('wss://stream.binance.com:9443/ws/solusdt@ticker');
let ws_xrp = new WebSocket('wss://stream.binance.com:9443/ws/xrpusdt@ticker');
let priceBtcElement = document.getElementById('btcprice');
let priceEthElement = document.getElementById('ethprice');
let priceBnbElement = document.getElementById('bnbprice');
let priceSolElement = document.getElementById('solprice');
let priceXrpElement = document.getElementById('xrpprice');
let diifBtcElement = document.getElementById('btcpricediff');
let diifEthElement = document.getElementById('ethpricediff');
let diifBnbElement = document.getElementById('bnbpricediff');
let diifSolElement = document.getElementById('solpricediff');
let diifXrpElement = document.getElementById('xrppricediff');
// let stockBtcObject = null;

// let stockBnbObject = null;
// let stockSolObject = null;
// let stockXrpObject = null;
ws_btc.onmessage = (event) => {
    stockBtcObject = JSON.parse(event.data);
}
ws_eth.onmessage = (event) => {
    stockEthObject = JSON.parse(event.data);
};
ws_bnb.onmessage = (event) => {
    stockBnbObject = JSON.parse(event.data);
};
ws_sol.onmessage = (event) => {
    stockSolObject = JSON.parse(event.data);
};
ws_xrp.onmessage = (event) => {
    stockXrpObject = JSON.parse(event.data);
};

setTimeout(() => {
    priceBtcElement.innerText = parseFloat(stockBtcObject.c).toFixed(2) + ' $USD';
    diifBtcElement.innerText = parseFloat(stockBtcObject.P).toFixed(2) + '%';
    priceEthElement.innerText = parseFloat(stockEthObject.c).toFixed(2) + ' $USD';
    diifEthElement.innerText = parseFloat(stockEthObject.P).toFixed(2) + '%';
    priceBnbElement.innerText = parseFloat(stockBnbObject.c).toFixed(2) + ' $USD';
    priceSolElement.innerText = parseFloat(stockSolObject.c).toFixed(2) + ' $USD';
    priceXrpElement.innerText = parseFloat(stockXrpObject.c).toFixed(2) + ' $USD';
    diifBnbElement.innerText = parseFloat(stockBnbObject.P).toFixed(2) + '%';
    diifSolElement.innerText = parseFloat(stockSolObject.P).toFixed(2) + '%';
    diifXrpElement.innerText = parseFloat(stockXrpObject.P).toFixed(2) + '%';
},2000);
setInterval(() => {
    priceBtcElement.innerText = parseFloat(stockBtcObject.c).toFixed(2) + ' $USD';
    priceEthElement.innerText = parseFloat(stockEthObject.c).toFixed(2) + ' $USD';
    priceBnbElement.innerText = parseFloat(stockBnbObject.c).toFixed(2) + ' $USD';
    priceSolElement.innerText = parseFloat(stockSolObject.c).toFixed(2) + ' $USD';
    priceXrpElement.innerText = parseFloat(stockXrpObject.c).toFixed(2) + ' $USD';
    diifBtcElement.innerText = parseFloat(stockBtcObject.P).toFixed(2) + '%';
    diifEthElement.innerText = parseFloat(stockEthObject.P).toFixed(2) + '%';
    diifBnbElement.innerText = parseFloat(stockBnbObject.P).toFixed(2) + '%';
    diifSolElement.innerText = parseFloat(stockSolObject.P).toFixed(2) + '%';
    diifXrpElement.innerText = parseFloat(stockXrpObject.P).toFixed(2) + '%';
},30000);
