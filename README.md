# 코인 모니터

비트코인 시세와 **모의 계좌**를 실시간으로 보는 웹 앱입니다. 폰·패드에서 홈 화면에 추가하면 앱처럼 열립니다.

- 열기: https://1jealy.github.io/coin-monitor/account.html (내 계좌) · https://1jealy.github.io/coin-monitor/index.html (시세)
- 가격: **빗썸 공개 시세**(실시간 웹소켓, REST)를 브라우저가 직접 받습니다. 별도 서버는 없습니다.
- 계좌: `mock_account.json`의 **예시 기록**입니다. 실제 계좌가 아니며, 주문 기능도 없습니다.
- 모의 투자 기록(`paper.html`)은 엔진이 돌아가는 PC/서버 환경에서만 표시됩니다.
- 연구 코드와 백테스트·모의 투자 엔진: [1jealy/auto-trading](https://github.com/1jealy/auto-trading)
- 투자 판단의 근거가 아니라 관찰용입니다.

사용한 공개 라이브러리: [Lightweight Charts](https://github.com/tradingview/lightweight-charts) (Apache-2.0),
[Pretendard](https://github.com/orioncactus/pretendard) (SIL OFL 1.1).
