import { initLogger } from "../log/log";
import { initServer } from "../server/server";
import fs from "fs";
import http from "http";
import path from "path";

describe("클라이언트가 서버에 요청을 하면", () => {
  const logger = initLogger("test");
  let server;
  let request;
  
  const testSocketResponseHandler = (socket) => {
    socket.on("data", (data) => {
        request = JSON.stringify(data.toString());
        logger.info(request);
        socket.write("HTTP/1.1 200 OK\r\n");
        socket.write("\r\n");
        socket.end();
      });
}

  afterEach(() => {
    if (server) {
      server.close();
    }
  });

  it("서버에서 Request 객체의 내용을 로그로 출력하고 저장한다.", async () => {


    server = await initServer(3000, testSocketResponseHandler, () => {
        logger.info(`server listing 3000...`)
    });

    await new Promise((resolve) => {
      fetch("http://localhost:3000").then(() => {
        resolve();
      });
    });

    const data = fs.readFileSync(
      path.join(__dirname, `../log/test-info.log`),
      "utf8",
    );

    const lines = data.split("\n");
    const lastLine = lines[lines.length - 2];
    const lastLog = JSON.parse(lastLine);
    expect(lastLog.message).toBe(request);
  });
});
