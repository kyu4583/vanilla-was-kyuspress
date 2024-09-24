import { initServer } from "../server/server.js";
import { HttpRequest, HttpResponse } from "../http/http.js";
import http from "http";
import { initLogger } from "../log/log.js";
import fs from "fs";
import path from "path";

describe("서버 API 테스트", () => {
  let server;
  const logger = initLogger("test");
  const socketHandler = (socket) => {
    socket.on("data", (data) => {
      const request = new HttpRequest(data.toString());
      // const response = someService.processMethod(request);

      request.processMethod(socket);
    });
  };

  const serverListeningCallback = () => {
    logger.info(`server listing 3000...`);
  };

  beforeEach(async () => {
    console.log("서버 열림");
    server = await initServer(3000, socketHandler, serverListeningCallback);
  });

  afterEach(async () => {
    console.log("서버 닫힘");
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

  it("index GET 요청 응답 테스트", async () => {
    const index = fs.readFileSync(
      path.join(__dirname, "../static/views/sample.html"),
      "utf-8",
    );

    await new Promise((resolve) => {
      http.get("http://localhost:3000/sample.html", async (res) => {
        let data = "";

        // 데이터를 조각으로 받음
        res.on("data", (chunk) => {
          data += chunk;
        });

        // 응답이 끝났을 때 JSON 파싱
        res.on("end", () => {
          try {
            console.log(data);
            expect(res.statusCode).toBe(200);
            expect(res.headers["content-type"]).toBe("text/html");
            expect(data).toEqual(index);
            resolve();
          } catch (error) {
            console.error("Error parsing JSON:", error);
          }
        });
      });
    });
  });

  it("form GET 요청 응답 테스트", async () => {
    const index = fs.readFileSync(
      path.join(__dirname, "../static/views/user/form.html"),
      "utf-8",
    );

    await new Promise((resolve) => {
      http.get("http://localhost:3000/user/form.html", async (res) => {
        let data = "";

        // 데이터를 조각으로 받음
        res.on("data", (chunk) => {
          data += chunk;
        });

        // 응답이 끝났을 때 JSON 파싱
        res.on("end", () => {
          try {
            console.log(data);
            expect(res.statusCode).toBe(200);
            expect(res.headers["content-type"]).toBe("text/html");
            expect(data).toEqual(index);
            resolve();
          } catch (error) {
            console.error("Error parsing JSON:", error);
          }
        });
      });
    });
  });
});

//   test("favicon GET 요청 응답 테스트", () => {
//     let favicon = "";
//     if (fs.existsSync("../static/favicon.ico")) {
//       favicon = fs.readFileSync("../static/favicon.ico");
//     }

//     http.get("http://localhost:3000/favicon.ico", (res) => {
//       expect(res.statusCode).toBe(200);
//       expect(res.headers["content-type"]).toBe("image/x-icon");
//       expect(res.data).toBe(favicon);
//     });
//   });
