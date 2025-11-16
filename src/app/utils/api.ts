// app/api/network.ts

const BASE_URL = "http://localhost:8080";

// 공통 fetch 함수
async function fetchAPI<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    throw new Error(`API Error: ${res.status}`);
  }

  return res.json();
}

// ====== 캡처 제어 ======
export const startCapture = () =>
  fetchAPI("/capture/start", { method: "POST" });

export const stopCapture = () =>
  fetchAPI("/capture/stop", { method: "POST" });

export const getCaptureStatus = () =>
  fetchAPI<{ is_capturing: boolean }>("/capture/status");

// ====== 데이터 조회 ======
export const getPacketIODataAPI = () =>
  fetchAPI("/data");

export const getAddressTypeDistAPI = () =>
  fetchAPI("/data/address_type_distribution");

export const getPacketSizeDistAPI = () =>
  fetchAPI("/data/packet_size_distribution");

export const getDNSQpsAPI = () =>
  fetchAPI("/data/dns_qps");

export const getLatestPacketsAPI = (limit = 100) =>
  fetchAPI(`/packets?limit=${limit}`);
