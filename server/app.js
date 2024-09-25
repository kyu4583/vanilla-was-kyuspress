import net from "net";
import { initLogger } from "../log/log.js";
const logger = initLogger();
const server = net.createServer((socket) => {
  socket.on("data", (data) => {
    const request = data.toString();
    // logger.info(request);
    // console.log(JSON.stringify(request));
    // console.log("Received request");
    // console.log(socket.remotePort);
    if (request.includes("GET")) {
      const response = "Hello, World!";
      socket.write("HTTP/1.1 200 OK\r\n"); // http.setVersion('1.1').setResponseCode('200');
      // socket.write('Content-Type: text/plain\r\n');
      socket.write("Connection: keep-alive\r\n"); // 1.1 자동
      socket.write(`Content-Length: ${response.length}\r\n`); // 항상 자동
      //socket.write('Connection: close\r\n');
      socket.write("\r\n"); // 항상 자동
      socket.write("Hello, World!\r\n"); // http.setBody('Hello, World!');
      socket.setKeepAlive(true, 3);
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

  socket.on("error", (err) => {
    console.error("Socket error:", err); // 오류를 처리
  });

  // socket.end를 호출하지 않고 0을 작성함으로써 해당 메시지가 끝이라는 것을 표시
  // 이렇게 해도 연결이 안끊어짐
  socket.on("end", () => {
    console.log(`${socket.remotePort}` + "test");
  });
});

server.listen(3000, () => {
  console.log("HTTP server running on port 3000");
});

// 엔드포인트 전역 컨텍스트 생성
// 데코레이터 패턴이란? 기존에 있었던거에 추가적으로 뭔가를 덧붙이는 거
// 그러면 Get라는 키워드를 붙은 애들은 엔드 포인트 전역 컨텍스트에 등록하면 되지 않을까?

export const EndPointList = {
  PUT: [],
  GET: ["/test"],
};

// ..컨트롤러

function getController() {
  // 시작점에서 엔드포인트 전역 컨텍스트에 url을 추가하는 코드를 넣는다.
}

// 전역 컨텍스트에 등록

// 요청이 들어와서 HttpRequest 객체가 만들어진다.
// 그다음에 Express 처럼 생각할 경우 res
// res.destination = '/test'

// 전역 컨텍스트에서 destination에 해당되는게 있는지 찾는거죠
// '/test.html' 이게 엔드포인트일 수도 있다.
// 없으면 아 이건 리소스 요청이다.
