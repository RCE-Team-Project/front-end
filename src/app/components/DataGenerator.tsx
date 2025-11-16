// utils/dataGenerator.ts

// 범용 시간 데이터 생성
const generateTimeData = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    // 시간 레이블은 임의로 5초 간격으로 설정
    time: `${i * 5}s`, 
  }));
};

// 그래프 1 (사용하지 않음 - API에서 대체됨): 실시간 패킷 입/출력에 사용되는 랜덤 데이터 구조
const generateRandomData = (index: number) => ({
  in: Math.floor(Math.random() * 200) + 50 + Math.sin(index / 5) * 50,
  out: Math.floor(Math.random() * 150) + 30 + Math.cos(index / 5) * 40,
});

export const getPacketIOData = () => generateTimeData(30).map((d, i) => ({
    ...d,
    ...generateRandomData(i),
}));

// 그래프 2 (사용하지 않음 - API에서 대체됨): 프로토콜 실시간 점유율
export const getProtocolShareData = () => ([
  { name: 'TCP', value: Math.floor(Math.random() * 40) + 40 }, 
  { name: 'UDP', value: Math.floor(Math.random() * 20) + 10 }, 
  { name: 'ICMP', value: Math.floor(Math.random() * 5) + 1 },   
  { name: 'Other', value: Math.floor(Math.random() * 5) + 1 }, 
]);

// ----------------------------------------------------------------------
// ⬇️ API 연동이 되지 않은 항목에서 현재 사용되는 함수 ⬇️
// ----------------------------------------------------------------------

// 그래프 3: 누적 프로토콜 통계 (바 차트)
export const getAccumulatedProtocolData = () => ([
  { name: 'TCP', packets: Math.floor(Math.random() * 50000) + 10000 },
  { name: 'UDP', packets: Math.floor(Math.random() * 20000) + 5000 },
  { name: 'HTTP', packets: Math.floor(Math.random() * 10000) + 2000 },
  { name: 'DNS', packets: Math.floor(Math.random() * 5000) + 1000 },
]);

// 그래프 4: 평균 패킷 크기 (버블 차트)
export const getAvgPacketSizeData = () => {
  return Array.from({ length: 20 }, (_, i) => ({
    x: i + 1, // 시간 인덱스 (1s, 3s, ... 레이블에 맞춤)
    // Y축 범위 50~1000 Bytes (Y축 가독성 개선 시 반영된 범위)
    y: Math.floor(Math.random() * 950) + 50, 
    z: Math.floor(Math.random() * 30) + 5, // 트래픽 양 (버블 크기)
  }));
};

// 그래프 5: 총 데이터 전송량 (히트맵 - Scatter Chart로 구현)
const DAYS = ['일', '월', '화', '수', '목', '금', '토'];
const HOURS = Array.from({ length: 24 }, (_, i) => i); // 0시부터 23시

export const getHeatmapData = () => {
  const data = [];
  for (let d = 0; d < DAYS.length; d++) { // 7일 (Y축)
    for (let h = 0; h < HOURS.length; h++) { // 24시간 (X축)
      // 데이터 전송량 (z): 1000 ~ 10000 범위의 랜덤 값
      const transfer = Math.floor(Math.random() * 9000) + 1000;
      
      data.push({
        x: h, // 시간 (0~23)
        y: d, // 요일 인덱스 (0~6)
        z: transfer, // 전송량 (Bytes, 버블 크기/색상)
        day: DAYS[d],
        hour: `${h}시`,
      });
    }
  }
  return data;
};

// 그래프 6 (사용하지 않음 - API에서 대체됨): 유니캐스트 vs 브로드캐스트
export const getBroadcastData = () => ([
  { name: '유니캐스트', value: Math.floor(Math.random() * 70) + 20 }, 
  { name: '브로드캐스트/멀티캐스트', value: Math.floor(Math.random() * 10) + 5 }, 
]);

// 그래프 7 (사용하지 않음 - API에서 대체됨): 패킷 크기 분포
export const getPacketSizeDistData = () => ([
  { name: '0-64B', count: Math.floor(Math.random() * 5000) + 1000 }, 
  { name: '65-256B', count: Math.floor(Math.random() * 3000) + 500 },
  { name: '257-1024B', count: Math.floor(Math.random() * 4000) + 1000 },
  { name: '1025-1500B', count: Math.floor(Math.random() * 6000) + 2000 }, 
]);

// 그래프 8 (사용하지 않음 - API에서 대체됨): 초당 DNS 쿼리 수
export const getDNSQueryData = () => generateTimeData(30).map(d => ({
  time: d.time,
  queries: Math.floor(Math.random() * 15) + 5,
}));