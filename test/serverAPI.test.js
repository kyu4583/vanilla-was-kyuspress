// import { initServer } from "../server/app.js";
// import http from "http";

// describe("서버 API 테스트", () => {
//   let server = initServer();

//   beforeEach(() => {
//     server = initServer();
//   });

//   test("index GET 요청 응답 테스트", () => {
//     const index = fs.readFileSync("../static/views/index.html", "utf-8");

//     http.get("http://localhost:3000/index.html", (res) => {
//       expect(res.statusCode).toBe(200);
//       expect(res.headers["content-type"]).toBe("text/html");
//       expect(res.data).toBe(index);
//     });
//   });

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

//   test("form GET 요청 응답 테스트", () => {
//     const form = fs.readFileSync("../static/views/form.html", "utf-8");

//     http.get("http://localhost:3000/user/form.html", (res) => {
//       expect(res.statusCode).toBe(200);
//       expect(res.headers["content-type"]).toBe("text/html");
//       expect(res.data).toBe(form);
//     });
//   });
// });
