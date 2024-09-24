import { server }  from './server';
import { initLogger } from "../log/log";
describe("서버에 대한 http 요청의 서버측 로깅 테스트", () => {
    //const logger = initLogger('test');
    const server = initServer();
    
    beforeEach(() => {
        server = initServer();
        // server.listen(3000, () => {
        //     logger.info(`Server listening 3000...`);
        // })
    });

    afterEach(() => {
        server.close();
    })

    test("GET / 요청에 대한 로깅", () => {
        
        // 서버에 임의의 GET 요청 실행
        // 로그 파일에 해당 로그가 생겼는지 확인
    });
    test("POST / 요청에 대한 로깅", () => {

    });
});