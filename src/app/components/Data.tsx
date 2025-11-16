// components/Data.ts

// 범용 시간 데이터 생성
const generateTimeData = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    time: `${i * 5}s`, // 5초 간격
    ...generateRandomData(i),
  }));
};

// 그래프 1: 실시간 패킷 입/출력 (라인 차트)
const generateRandomData = (index: number) => ({
  in: Math.floor(Math.random() * 200) + 50 + Math.sin(index / 5) * 50,
  out: Math.floor(Math.random() * 150) + 30 + Math.cos(index / 5) * 40,
});

export const getPacketIOData = () => generateTimeData(30);

// 그래프 2: 프로토콜 실시간 점유율 (파이 차트)
export const getProtocolShareData = () => ([
  { name: 'TCP', value: Math.floor(Math.random() * 40) + 40 }, // 40-80%
  { name: 'UDP', value: Math.floor(Math.random() * 20) + 10 }, // 10-30%
  { name: 'ICMP', value: Math.floor(Math.random() * 5) + 1 },   // 1-6%
  { name: 'Other', value: Math.floor(Math.random() * 5) + 1 }, // 1-6%
]);

// 그래프 3: 누적 프로토콜 통계 (바 차트)
export const getAccumulatedProtocolData = () => ([
  { name: 'TCP', packets: Math.floor(Math.random() * 50000) + 10000 },
  { name: 'UDP', packets: Math.floor(Math.random() * 20000) + 5000 },
  { name: 'HTTP', packets: Math.floor(Math.random() * 10000) + 2000 },
  { name: 'DNS', packets: Math.floor(Math.random() * 5000) + 1000 },
]);

// 그래프 4: 평균 패킷 크기 (버블 차트 - Recharts는 산점도/Scatter 사용)
export const getAvgPacketSizeData = () => {
  return Array.from({ length: 20 }, (_, i) => ({
    x: i, // 시간 인덱스
    y: Math.floor(Math.random() * 1000) + 50, // 평균 크기 (Bytes)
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

// 그래프 6: 유니캐스트 vs 브로드캐스트 (도넛 차트)
export const getBroadcastData = () => ([
  { name: '유니캐스트', value: Math.floor(Math.random() * 70) + 20 }, // 20-90%
  { name: '브로드캐스트', value: Math.floor(Math.random() * 10) + 5 }, // 5-15%
]);

// 그래프 7: 패킷 크기 분포 (히스토그램 바 차트)
export const getPacketSizeDistData = () => ([
  { name: '0-64B', count: Math.floor(Math.random() * 5000) + 1000 }, // 제어/ACK
  { name: '65-256B', count: Math.floor(Math.random() * 3000) + 500 },
  { name: '257-1024B', count: Math.floor(Math.random() * 4000) + 1000 },
  { name: '1025-1500B', count: Math.floor(Math.random() * 6000) + 2000 }, // 데이터 전송
]);

// 그래프 8: 초당 DNS 쿼리 수 (라인 차트)
export const getDNSQueryData = () => generateTimeData(30).map(d => ({
  time: d.time,
  queries: Math.floor(Math.random() * 15) + 5,
}));