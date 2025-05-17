const HOST = 'weijun-sound';
const PORT = 3000;

export default {
    ws: `ws://${HOST}:${PORT}/ws`, // WebSocket 连接端点
    http: `http://${HOST}:${PORT}`, // HTTP API 端点
}