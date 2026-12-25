import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Maps from './pages/Maps'
import MapDetail from './pages/MapDetail'
import Agents from './pages/Agents'
import AgentDetail from './pages/AgentDetail'
import Learn from './pages/Learn'
import Search from './pages/Search'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="maps" element={<Maps />} />
        <Route path="maps/:mapId" element={<MapDetail />} />
        <Route path="agents" element={<Agents />} />
        <Route path="agents/:agentId" element={<AgentDetail />} />
        <Route path="learn" element={<Learn />} />
        <Route path="search" element={<Search />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
