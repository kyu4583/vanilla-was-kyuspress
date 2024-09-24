import { HttpResponse, HttpRequest } from "../http/http";

describe("HTTP 요청이 들어올 때", () => {
  it("HTTP 요청에 따라서 Request 객체를 생성한다.", () => {
    const request = new HttpRequest(
      `GET /api/users HTTP/1.1\r\nHost: www.example.com\r\nUser-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36\r\nAccept: application/json\r\n\r\n`,
    );
    console.log(request.getHeaders());
    expect(request.getHeaders()).toEqual({
      host: "www.example.com",
      "user-agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
      accept: "application/json",
    });
  });
});
