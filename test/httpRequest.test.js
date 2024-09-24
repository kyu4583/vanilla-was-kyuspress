import { initLogger } from "../log/log";
import fs from "fs";
import http from "http";
import path from "path";
import net from "net";

describe("클라이언트가 서버에 요청을 하면", () => {
  let server;

  afterEach(() => {
    if (server) {
      server.close();
    }
  });

  it("서버에서 Request 객체의 내용을 로그로 출력하고 저장한다.", (done) => {
    const logger = initLogger("test");

    let request;
    server = net.createServer((socket) => {
      socket.on("data", (data) => {
        const response = "Hello, World!";
        request = JSON.stringify(data.toString());
        logger.info(request);
        socket.write("HTTP/1.1 200 OK\r\n");
        socket.write("\r\n");
        socket.end();
      });
    });

    server.listen(3000, () => {
      logger.info(`Server listening on port 3000...`);

      http.get("http://localhost:3000", () => {
        const data = fs.readFileSync(
          path.join(__dirname, `../log/test-info.log`),
          "utf8",
        );
        const lines = data.split("\n");
        const lastLine = lines[lines.length - 2];
        const lastLog = JSON.parse(lastLine);

        expect(lastLog.message).toBe(request);

        done();
      });
    });
  });
});
