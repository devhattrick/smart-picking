// src/App.tsx
import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Inbound from './pages/Inbound';
import Outbound from './pages/Outbound';
import History from './pages/History';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import { demoUsers, initialProducts, initialHistory } from './data/mockData';
import type { User } from './types';

const demoRoleKey = 'smart-picking-demo-role';

const getStoredUser = (): User | null => {
  const role = sessionStorage.getItem(demoRoleKey);
  return demoUsers.find(user => user.role === role) ?? null;
};

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [history, setHistory] = useState(initialHistory);
  const [user, setUser] = useState<User | null>(getStoredUser);

  const selectDemoUser = (nextUser: User | null) => {
    if (nextUser) {
      sessionStorage.setItem(demoRoleKey, nextUser.role);
    } else {
      sessionStorage.removeItem(demoRoleKey);
    }
    setUser(nextUser);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login onSelectUser={selectDemoUser} />} />

        <Route path="/" element={user ? <Layout products={products} setProducts={setProducts} history={history} setHistory={setHistory} user={user} onLogout={() => selectDemoUser(null)} /> : <Navigate to="/login" replace />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={user?.role === 'admin' ? <Home /> : <Navigate to="/dashboard" replace />} />
          <Route path="inbound" element={<Inbound />} />
          <Route path="outbound" element={<Outbound />} />
          <Route path="history" element={<History />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
