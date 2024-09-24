export default {
  transform: {
    "^.+\\.js$": "babel-jest", // 모든 JS 파일을 Babel로 변환
  },
  testEnvironment: "node", // 노드 환경에서 테스트 실행
};
