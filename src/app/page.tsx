// app/page.tsx
'use client'; 

import { useState, useEffect, useMemo } from 'react'; // useMemo 추가
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, ScatterChart, Scatter, ZAxis
} from 'recharts';
import ChartContainer from '@/app/components/Chart';
import {
  getPacketIOData, getProtocolShareData, getAccumulatedProtocolData,
  getAvgPacketSizeData, getBroadcastData, getPacketSizeDistData, getDNSQueryData,
  getHeatmapData
} from '@/app/components/Data';

// Recharts에서 사용할 색상 팔레트
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658'];

// --- 차트 컴포넌트 인터페이스 정의 ---
interface ChartProps {
  data: any; // 각 그래프에 맞는 데이터 구조
}

// --- 그래프 렌더링 함수 (데이터를 prop으로 받도록 수정) ---

const PacketIOChart: React.FC<ChartProps> = ({ data }) => (
  <ResponsiveContainer width="100%" height="100%">
    <LineChart data={data}>
      <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
      <XAxis dataKey="time" stroke="#555" />
      <YAxis stroke="#555" />
      <Tooltip />
      <Legend />
      <Line type="monotone" dataKey="in" name="패킷 입력" stroke="#0088FE" dot={false} strokeWidth={2} />
      <Line type="monotone" dataKey="out" name="패킷 출력" stroke="#00C49F" dot={false} strokeWidth={2} />
    </LineChart>
  </ResponsiveContainer>
);

const ProtocolShareChart: React.FC<ChartProps> = ({ data }) => (
  <ResponsiveContainer width="100%" height="100%">
    <PieChart>
      <Pie
        data={data}
        cx="50%"
        cy="50%"
        innerRadius={0}
        outerRadius={100}
        fill="#8884d8"
        paddingAngle={0}
        dataKey="value"
        labelLine={false}
        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
      >
        {data.map((_: any, index: number) => (
          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip formatter={(value, name) => [`${value} 패킷`, name as string]} />
    </PieChart>
  </ResponsiveContainer>
);

const AccumulatedProtocolChart: React.FC<ChartProps> = ({ data }) => (
  <ResponsiveContainer width="100%" height="100%">
    <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
      <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
      <XAxis type="number" stroke="#555" />
      <YAxis dataKey="name" type="category" stroke="#555" />
      <Tooltip />
      <Legend />
      <Bar dataKey="packets" fill="#FFBB28" name="누적 패킷 수" />
    </BarChart>
  </ResponsiveContainer>
);

const AvgPacketSizeChart: React.FC<ChartProps> = ({ data }) => (
  <ResponsiveContainer width="100%" height="100%">
    <ScatterChart margin={{ top: 20, right: 20, bottom: 10, left: 10 }}>
      <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
      <XAxis dataKey="x" name="시간 경과" unit="s" stroke="#555" />
      <YAxis 
          dataKey="y"
          name="평균 크기"
          unit="Bytes"
          stroke="#555"
          tickCount={5}
          tickFormatter={(value) => `${value} Bytes`}
          width={80}
          />
      <Tooltip cursor={{ strokeDasharray: '3 3' }} formatter={(value, name) => [`${value} ${name === 'y' ? 'Bytes' : 's'}`, name as string]} />
      <Legend />
      <Scatter name="평균 패킷 크기" data={data} fill="#FF8042" shape="circle" />
    </ScatterChart>
  </ResponsiveContainer>
);

const DataTransferHeatmap: React.FC<ChartProps> = ({ data }) => {
  const maxZ = Math.max(...data.map((d: any) => d.z));
  
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const dataPoint = payload[0].payload;
      return (
        <div className="bg-white p-2 border border-gray-300 shadow-lg text-sm rounded">
          <p className="font-bold">{dataPoint.day}, {dataPoint.hour}</p>
          <p>전송량: <span className="text-red-600 font-medium">{dataPoint.z.toLocaleString()}</span> Bytes</p>
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
        <XAxis 
          dataKey="x" 
          type="number" 
          name="시간 (시)" 
          domain={[-1, 24]} 
          tickCount={13} 
          tickFormatter={(tick) => `${tick}:00`}
          stroke="#555"
        />
        <YAxis 
          dataKey="y" 
          type="number" 
          name="요일" 
          domain={[-1, 7]} 
          tickCount={7} 
          tickFormatter={(tick) => ['일', '월', '화', '수', '목', '금', '토'][tick] || ''} 
          stroke="#555"
        />
        <ZAxis dataKey="z" range={[50, 400]} domain={[0, maxZ]} name="전송량 (Bytes)" />
        <CustomTooltip />
        
        <Scatter 
          name="총 전송량" 
          data={data} 
          fill="#ef4444" 
          opacity={0.7}
        />
      </ScatterChart>
    </ResponsiveContainer>
  );
};

const BroadcastChart: React.FC<ChartProps> = ({ data }) => (
  <ResponsiveContainer width="100%" height="100%">
    <PieChart>
      <Pie
        data={data}
        cx="50%"
        cy="50%"
        innerRadius={80} 
        outerRadius={110}
        dataKey="value"
        labelLine={false}
        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
      >
        {data.map((_: any, index: number) => (
          <Cell key={`cell-${index}`} fill={COLORS[index]} />
        ))}
      </Pie>
      <Tooltip formatter={(value, name) => [`${value}% 점유율`, name as string]} />
    </PieChart>
  </ResponsiveContainer>
);

const PacketSizeDistributionChart: React.FC<ChartProps> = ({ data }) => (
  <ResponsiveContainer width="100%" height="100%">
    <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
      <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
      <XAxis dataKey="name" stroke="#555" name="패킷 크기 구간" />
      <YAxis stroke="#555" />
      <Tooltip />
      <Legend />
      <Bar dataKey="count" fill="#8884d8" name="패킷 수" />
    </BarChart>
  </ResponsiveContainer>
);

const DNSQueryChart: React.FC<ChartProps> = ({ data }) => (
  <ResponsiveContainer width="100%" height="100%">
    <LineChart data={data}>
      <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
      <XAxis dataKey="time" stroke="#555" />
      <YAxis stroke="#555" />
      <Tooltip />
      <Legend />
      <Line type="monotone" dataKey="queries" name="초당 쿼리 수" stroke="#FFBB28" dot={false} strokeWidth={2} />
    </LineChart>
  </ResponsiveContainer>
);


// --- 메인 대시보드 컴포넌트 ---

const getInitialData = () => ({
  packetIO: getPacketIOData(),
  protocolShare: getProtocolShareData(),
  accumulatedProtocol: getAccumulatedProtocolData(),
  avgPacketSize: getAvgPacketSizeData(),
  heatmap: getHeatmapData(),
  broadcast: getBroadcastData(),
  packetSizeDist: getPacketSizeDistData(),
  dnsQuery: getDNSQueryData(),
});

export default function DashboardPage() {
  // 1. 데이터 상태 관리
  const [data, setData] = useState(getInitialData);

  // 2. 2초마다 데이터 갱신
  useEffect(() => {
    const interval = setInterval(() => {
      setData(getInitialData()); 
    }, 2000); // 2000ms = 2초

    // 클린업 함수: 컴포넌트 unmount 시 타이머를 정리
    return () => clearInterval(interval);
  }, []); // 빈 배열: 최초 마운트 시에만 실행

  // 3. 차트 배열 (데이터 상태를 prop으로 전달)
  const charts = useMemo(() => [
    { id: 1, title: '실시간 패킷 입/출력', chartType: '라인 차트', description: '들어오고 나가는 패킷의 양을 보여줍니다.', component: <PacketIOChart data={data.packetIO} /> },
    { id: 2, title: '프로토콜 실시간 점유율', chartType: '파이 차트', description: 'TCP, UDP 등 프로토콜별 실시간 트래픽 비율을 보여줍니다.', component: <ProtocolShareChart data={data.protocolShare} /> },
    { id: 3, title: '누적 프로토콜 통계', chartType: '바 차트', description: '캡처 시작 후, 프로토콜별로 누적된 패킷 총량을 보여줍니다.', component: <AccumulatedProtocolChart data={data.accumulatedProtocol} /> },
    { id: 4, title: '평균 패킷 크기', chartType: '버블 차트', description: '시간에 따른 평균 패킷 크기의 변화를 보여줍니다.', component: <AvgPacketSizeChart data={data.avgPacketSize} /> },
    { id: 5, title: '총 데이터 전송량', chartType: '히트맵', description: '시간에 따라 누적된 총 데이터 전송량(Bytes)을 보여줍니다.', component: <DataTransferHeatmap data={data.heatmap} /> }, 
    { id: 6, title: '유니캐스트 vs 브로드캐스트', chartType: '도넛 차트', description: '특정 대상 vs 네트워크 전체 트래픽 비율 (네트워크 소음 파악)', component: <BroadcastChart data={data.broadcast} /> },
    { id: 7, title: '패킷 크기 분포', chartType: '히스토그램 바 차트', description: '작은 패킷(제어)과 큰 패킷(데이터)의 구간별 분포를 보여줍니다.', component: <PacketSizeDistributionChart data={data.packetSizeDist} /> },
    { id: 8, title: '초당 DNS 쿼리 수', chartType: '라인 차트', description: '네트워크에서 발생하는 DNS 요청의 빈도를 실시간으로 보여줍니다.', component: <DNSQueryChart data={data.dnsQuery} /> },
  ], [data]);

  return (
    <div className="min-h-screen bg-gray-50 p-8">

      <main className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {charts.map((graph) => (
          <div key={graph.id} className="h-96">
            <ChartContainer
              title={graph.title}
              chartType={graph.chartType}
              description={graph.description}
            >
              {graph.component} 
            </ChartContainer>
          </div>
        ))}
      </main>
    </div>
  );
}