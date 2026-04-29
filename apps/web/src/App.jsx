import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Stats from './components/Stats.jsx';
import Workflow from './components/Workflow.jsx';
import RepairNeedForm from './components/RepairNeedForm.jsx';
import DiagnosisPanel from './components/DiagnosisPanel.jsx';
import Repairers from './components/Repairers.jsx';
import Cases from './components/Cases.jsx';
import Orders from './components/Orders.jsx';
import Footer from './components/Footer.jsx';
import { apiBaseUrl } from './data/mockData.js';

export default function App() {
  const [stats, setStats] = useState(null);
  const [repairers, setRepairers] = useState([]);
  const [cases, setCases] = useState([]);
  const [orders, setOrders] = useState([]);
  const [diagnosis, setDiagnosis] = useState(null);
  const [apiStatus, setApiStatus] = useState('checking');

  useEffect(() => {
    async function load() {
      try {
        const healthRes = await fetch(`${apiBaseUrl}/api/health`);
  
        if (!healthRes.ok) {
          throw new Error('API not ready');
        }
  
        setApiStatus('online');
  
        const [statsRes, repairersRes, casesRes, ordersRes] = await Promise.all([
          fetch(`${apiBaseUrl}/api/stats`),
          fetch(`${apiBaseUrl}/api/repairers`),
          fetch(`${apiBaseUrl}/api/cases`),
          fetch(`${apiBaseUrl}/api/orders`)
        ]);
  
        if (statsRes.ok) {
          setStats(await statsRes.json());
        }
  
        if (repairersRes.ok) {
          setRepairers(await repairersRes.json());
        }
  
        if (casesRes.ok) {
          setCases(await casesRes.json());
        }
  
        if (ordersRes.ok) {
          setOrders(await ordersRes.json());
        }
      } catch (error) {
        console.error(error);
        setApiStatus('offline');
      }
    }
  
    load();
  }, []);

  function handleOrderCreated(order) {
    setOrders((prev) => [order, ...prev]);
  }

  return (
    <div>
      <Header />
      <main>
        <div className={`apiBanner ${apiStatus}`}>
          <span />
          {apiStatus === 'checking' && '正在检测后端 API...'}
          {apiStatus === 'online' && `后端 API 已连接：${apiBaseUrl}`}
          {apiStatus === 'offline' && `后端 API 未连接，请确认已运行 npm run dev：${apiBaseUrl}`}
        </div>
        <Stats stats={stats} />
        <Workflow />
        <RepairNeedForm onDiagnosis={setDiagnosis} onOrderCreated={handleOrderCreated} />
        <DiagnosisPanel diagnosis={diagnosis} />
        <Repairers repairers={repairers} />
        <Orders orders={orders} />
        <Cases cases={cases} />
      </main>
      <Footer />
    </div>
  );
}
