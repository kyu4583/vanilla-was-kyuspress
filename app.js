import { Server } from "./modules/server/server.js";
import { Router } from "./modules/router/Router.js";

export const userRouter = new Router("/user");

userRouter.get("/create", (req, res) => {
  const { userId, password, name } = req.query;
  console.log(userId);
});

const app = new Server();
app.static("static");
app.initServer();
app.listen(3000);

//   socket.on("error", (err) => {
//     console.error("Socket error:", err); // 오류를 처리
//   });

//   // socket.end를 호출하지 않고 0을 작성함으로써 해당 메시지가 끝이라는 것을 표시
//   // 이렇게 해도 연결이 안끊어짐
//   socket.on("end", () => {
//     console.log(`${socket.remotePort}` + "test");
//   });
// });

// server.listen(3000, () => {
//   console.log("HTTP server running on port 3000");
// });

// // 엔드포인트 전역 컨텍스트 생성
// // 데코레이터 패턴이란? 기존에 있었던거에 추가적으로 뭔가를 덧붙이는 거
// // 그러면 Get라는 키워드를 붙은 애들은 엔드 포인트 전역 컨텍스트에 등록하면 되지 않을까?

// export const EndPointList = {
//   PUT: [],
//   GET: ["/test"],
// };

// // ..컨트롤러

// function getController() {
//   // 시작점에서 엔드포인트 전역 컨텍스트에 url을 추가하는 코드를 넣는다.
// }

// // 전역 컨텍스트에 등록

// // 요청이 들어와서 HttpRequest 객체가 만들어진다.
// // 그다음에 Express 처럼 생각할 경우 res
// // res.destination = '/test'

// // 전역 컨텍스트에서 destination에 해당되는게 있는지 찾는거죠
// // '/test.html' 이게 엔드포인트일 수도 있다.
// // 없으면 아 이건 리소스 요청이다.
