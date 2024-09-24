import net from 'net';
import { initLogger } from '../log/log.js';
const logger = initLogger();
const server = net.createServer(socket => {
    socket.on('data', data => {


        const request = data.toString();
        // logger.info(request);
        console.log(JSON.stringify(request));
        console.log("Received request");
        console.log(socket.remotePort);
        if (request.includes('GET')) {
            const response = 'Hello, World!';
            socket.write('HTTP/1.1 200 OK\r\n');
            // socket.write('Content-Type: text/plain\r\n');
            socket.write('Connection: keep-alive\r\n');
            socket.write(`Content-Length: ${response.length}\r\n`);
            //socket.write('Connection: close\r\n');
            socket.write('\r\n');
            socket.write('Hello, World!\r\n');
            socket.setKeepAlive(true, 3)
            // socket.write('\r\n');
            // socket.end();
            // socket.write('HTTP/1.1 200 OK\r\n');
        
            // socket.write('Content-Type: text/plain\r\n');
            // socket.write(`Content-Length: ${response.length}\r\n`);
            // socket.write('\r\n');
            // socket.write(response);
            
            
        //     // 응답을 즉시 전송합니다.
        }
    });

    socket.on('error', (err) => {
        console.error('Socket error:', err);  // 오류를 처리
    });

    // socket.end를 호출하지 않고 0을 작성함으로써 해당 메시지가 끝이라는 것을 표시
    // 이렇게 해도 연결이 안끊어짐
    socket.on('end', () => {
        console.log(`${socket.remotePort}` + "test");
    })


});

server.listen(3000, () => {
    console.log('HTTP server running on port 3000');

});

