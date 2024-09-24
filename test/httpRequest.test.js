import { server }  from './server';
import { initLogger } from "../log/log";
import fetch from 'node-fetch';
import fs from 'fs';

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
        fetch('http://localhost:3000')
            .then(res => {
                expect(res.status).toBe(200);
                fs.readFile(`../log/test-info.log`, 'utf8', (data) => {
                    // 마지막 줄을 확인
                    expect(data.message).toContain('GET / HTTP/1.1');
                    expect(logEntry.message).toContain('Host: localhost:3000');

        
                });
            })
            .catch(err => {
                console.error(err);
            });

        // 서버에 임의의 GET 요청 실행
        // 로그 파일에 해당 로그가 생겼는지 확인
    });
    test("POST / 요청에 대한 로깅", () => {

    });
});