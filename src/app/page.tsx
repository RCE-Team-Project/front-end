// app/page.tsx
'use client'; 

import { useState, useEffect } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, ScatterChart, Scatter, ZAxis
} from 'recharts';
import ChartContainer from '@/app/components/ChartContainer';

// Recharts에서 사용할 색상 팔레트
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658'];

// API 베이스 URL (환경에 맞게 수정)
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

// --- 차트 컴포넌트 인터페이스 정의 ---
interface ChartProps {
  data: any;
}

// --- 그래프 렌더링 함수 ---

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
  const maxZ = data.length > 0 ? Math.max(...data.map((d: any) => d.z)) : 1;
  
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

// --- API 호출 함수들 ---

const fetchData = async (endpoint: string) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      mode: 'cors',
    });
    
    if (!response.ok) {
      console.error(`HTTP error! status: ${response.status}, endpoint: ${endpoint}`);
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log(`Data from ${endpoint}:`, data);
    return data;
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error);
    return null;
  }
};

// --- 데이터 변환 함수들 ---

const transformPPSData = (apiData: any) => {
  if (!apiData || !apiData.pps_data) return [];
  return apiData.pps_data.map((value: number, index: number) => ({
    time: `${index}s`,
    in: value,
    out: value * 0.8 // 출력은 입력의 80%로 가정 (실제 API에서 제공하면 수정)
  }));
};

const transformTopIPsData = (apiData: any) => {
  if (!apiData || !apiData.top_ips_data) return [];
  return Object.entries(apiData.top_ips_data).map(([ip, count]: [string, any]) => ({
    name: ip,
    value: count
  }));
};

const transformAddressTypeDistribution = (apiData: any) => {
  if (!apiData || !apiData.distribution) return [];
  return Object.entries(apiData.distribution).map(([type, count]: [string, any]) => ({
    name: type,
    value: count
  }));
};

const transformPacketSizeDistribution = (apiData: any) => {
  if (!apiData || !apiData.distribution) return [];
  return Object.entries(apiData.distribution).map(([size, count]: [string, any]) => ({
    name: size,
    count: count
  }));
};

const transformDNSQPS = (apiData: any) => {
  if (!apiData || !apiData.dns_qps) return [];
  return apiData.dns_qps.map((value: number, index: number) => ({
    time: `${apiData.x_axis?.[index] ?? index}s`,
    queries: value
  }));
};

// --- 메인 대시보드 컴포넌트 ---

interface DashboardData {
  packetIO: any[];
  protocolShare: any[];
  accumulatedProtocol: any[];
  avgPacketSize: any[];
  heatmap: any[];
  broadcast: any[];
  packetSizeDist: any[];
  dnsQuery: any[];
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData>({
    packetIO: [],
    protocolShare: [],
    accumulatedProtocol: [],
    avgPacketSize: [],
    heatmap: [],
    broadcast: [],
    packetSizeDist: [],
    dnsQuery: [],
  });
  const [error, setError] = useState<string | null>(null);

  // 데이터 갱신
  const updateData = async () => {
    try {
      const [
        mainData,
        addressType,
        packetSize,
        dnsData
      ] = await Promise.all([
        fetchData('/data'),
        fetchData('/data/address_type_distribution'),
        fetchData('/data/packet_size_distribution'),
        fetchData('/data/dns_qps')
      ]);

      console.log('Fetched data:', { mainData, addressType, packetSize, dnsData });

      const newData = {
        packetIO: transformPPSData(mainData),
        protocolShare: transformTopIPsData(mainData),
        accumulatedProtocol: transformTopIPsData(mainData), // 누적 데이터로 사용
        avgPacketSize: mainData?.pps_data?.map((value: number, index: number) => ({
          x: index,
          y: value * 64 // 평균 패킷 크기 추정
        })) || [],
        heatmap: [], // 히트맵 데이터는 별도 변환 필요
        broadcast: transformAddressTypeDistribution(addressType),
        packetSizeDist: transformPacketSizeDistribution(packetSize),
        dnsQuery: transformDNSQPS(dnsData),
      };

      console.log('Transformed data:', newData);
      setData(newData);
      setError(null);
    } catch (error) {
      console.error('Error updating data:', error);
      setError('데이터를 가져오는 중 오류가 발생했습니다.');
    }
  };

  // 초기 로드 및 주기적 갱신
  useEffect(() => {
    updateData(); // 초기 로드
    
    const interval = setInterval(() => {
      updateData();
    }, 500);

    return () => clearInterval(interval);
  }, []);

  const charts = [
    { id: 1, title: '실시간 패킷 입/출력', chartType: '라인 차트', description: '들어오고 나가는 패킷의 양을 보여줍니다.', component: <PacketIOChart data={data.packetIO} /> },
    { id: 2, title: '프로토콜 실시간 점유율', chartType: '파이 차트', description: 'TCP, UDP 등 프로토콜별 실시간 트래픽 비율을 보여줍니다.', component: <ProtocolShareChart data={data.protocolShare} /> },
    { id: 3, title: '누적 프로토콜 통계', chartType: '바 차트', description: '캡처 시작 후, 프로토콜별로 누적된 패킷 총량을 보여줍니다.', component: <AccumulatedProtocolChart data={data.accumulatedProtocol} /> },
    { id: 4, title: '평균 패킷 크기', chartType: '버블 차트', description: '시간에 따른 평균 패킷 크기의 변화를 보여줍니다.', component: <AvgPacketSizeChart data={data.avgPacketSize} /> },
    { id: 5, title: '총 데이터 전송량', chartType: '히트맵', description: '시간에 따라 누적된 총 데이터 전송량(Bytes)을 보여줍니다.', component: <DataTransferHeatmap data={data.heatmap} /> }, 
    { id: 6, title: '유니캐스트 vs 브로드캐스트', chartType: '도넛 차트', description: '특정 대상 vs 네트워크 전체 트래픽 비율 (네트워크 소음 파악)', component: <BroadcastChart data={data.broadcast} /> },
    { id: 7, title: '패킷 크기 분포', chartType: '히스토그램 바 차트', description: '작은 패킷(제어)과 큰 패킷(데이터)의 구간별 분포를 보여줍니다.', component: <PacketSizeDistributionChart data={data.packetSizeDist} /> },
    { id: 8, title: '초당 DNS 쿼리 수', chartType: '라인 차트', description: '네트워크에서 발생하는 DNS 요청의 빈도를 실시간으로 보여줍니다.', component: <DNSQueryChart data={data.dnsQuery} /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">네트워크 패킷 분석 대시보드</h1>
        {error && (
          <div className="text-red-600 text-sm bg-red-50 px-4 py-2 rounded-lg">
            {error}
          </div>
        )}
      </div>

      <main className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {charts.map((graph) => (
          <div key={graph.id} className="h-96">
            <ChartContainer
              title={graph.title}
              chartType={graph.chartType}
              description={graph.description}
            >
              {data[graph.id === 1 ? 'packetIO' : 
                    graph.id === 2 ? 'protocolShare' :
                    graph.id === 3 ? 'accumulatedProtocol' :
                    graph.id === 4 ? 'avgPacketSize' :
                    graph.id === 5 ? 'heatmap' :
                    graph.id === 6 ? 'broadcast' :
                    graph.id === 7 ? 'packetSizeDist' : 'dnsQuery'].length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                  <svg className="w-16 h-16 mb-4 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <p className="text-sm">데이터 로딩 중...</p>
                </div>
              ) : (
                graph.component
              )}
            </ChartContainer>
          </div>
        ))}
      </main>
    </div>
  );
}