import { initServer } from "../server/server.js";
import { HttpRequest } from "../http/HttpRequest.js";
import { initLogger } from "../log/log.js";
import fs from "fs";
import path from "path";

describe("클라이언트가 서버에서 자원을 요청할 때,", () => {
  let server;
  const logger = initLogger("test");
  const socketHandler = (socket) => {
    socket.on("data", (data) => {
      const request = new HttpRequest(data.toString());
      request.processMethod(socket);
      socket.end();
    });

    socket.on("end", () => {
      console.log("end socket");
    });
  };

  const serverListeningCallback = () => {
    logger.info(`server listing 3000...`);
  };

  beforeAll(async () => {
    server = await initServer(3000, socketHandler, serverListeningCallback);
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

  it("sample.html 자원을 요청하면 해당 html 파일에 대한 데이터를 HTTP 응답으로 반환한다.", async () => {
    const index = fs.readFileSync(
      path.join(__dirname, "../static/views/sample.html"),
      "utf-8",
    );

    const res = await fetch("http://localhost:3000/sample.html");
    const html = await res.text();
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("text/html");
    expect(html).toEqual(index);
  });

  it("user/form.html 자원을 요청하면 해당 html 파일에 대한 데이터를 HTTP 응답으로 반환한다.", async () => {
    const index = fs.readFileSync(
      path.join(__dirname, "../static/views/user/form.html"),
      "utf-8",
    );

    const res = await fetch("http://localhost:3000/user/form.html");
    const html = await res.text();
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("text/html");
    expect(html).toEqual(index);
  });
});
