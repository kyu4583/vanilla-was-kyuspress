import { initLogger } from "../log/log";
import { initServer } from "../server/server";
import fs from "fs";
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
      socket.destroy();
    });
  };

  const serverListeningCallback = () => {
    logger.info(`server listing 3000...`);
  };

  beforeAll(async () => {
    server = await initServer(
      4000,
      testSocketResponseHandler,
      serverListeningCallback,
    );
  });

  afterAll(async () => {
    if (server) {
      await new Promise((resolve) => {
        server.close((err) => {
          if (err) {
            console.error("서버 닫는 중 에러 발생:", err);
          } else {
            console.log("서버가 정상적으로 종료되었습니다.");
          }
          resolve(); // 서버가 닫히면 resolve
        });
      });
    }
  });

  it("서버에서 Request 객체의 내용을 로그로 출력하고 저장한다.", async () => {
    await fetch("http://localhost:4000");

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
