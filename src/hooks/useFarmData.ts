import { useEffect, useState } from "react";

const API_BASE = "http://192.168.4.1";

export interface FarmData {
  soil: number;
  temperature: number;
  humidity: number;
  irrigation: boolean;
  autoMode: boolean;
}

export interface FarmHistory {
  soil: number[];
  temperature: number[];
  humidity: number[];
  time: string[];
}

export function useFarmData() {
  const [lastUpdate, setLastUpdate] = useState("");
  const [isOnline, setIsOnline] = useState(true);
  const [data, setData] = useState<FarmData>({
    soil: 0,
    temperature: 0,
    humidity: 0,
    irrigation: false,
    autoMode: false,
  });
  const [history, setHistory] = useState<FarmHistory>({
    soil: [],
    temperature: [],
    humidity: [],
    time: [],
  });

  const fetchData = async () => {
    try {
      const res = await fetch(`${API_BASE}/data`);
      const json: FarmData = await res.json();
      setData(json);
      setLastUpdate(new Date().toLocaleTimeString());
      setIsOnline(true);
      setHistory((prev) => ({
        soil: [...prev.soil.slice(-9), json.soil],
        temperature: [...prev.temperature.slice(-9), json.temperature],
        humidity: [...prev.humidity.slice(-9), json.humidity],
        time: [...prev.time.slice(-9), new Date().toLocaleTimeString()],
      }));
    } catch {
      setIsOnline(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const turnOn = () => fetch(`${API_BASE}/on`);
  const turnOff = () => fetch(`${API_BASE}/off`);
  const enableAuto = () => fetch(`${API_BASE}/autoOn`);
  const disableAuto = () => fetch(`${API_BASE}/autoOff`);

  return { data, history, isOnline, lastUpdate, turnOn, turnOff, enableAuto, disableAuto };
}