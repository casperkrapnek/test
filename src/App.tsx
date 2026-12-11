import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Directory } from './pages/Directory'
import { Home } from './pages/Home'
import { ListingSignup } from './pages/ListingSignup'
import { ProfileDetail } from './pages/ProfileDetail'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="verzeichnis" element={<Directory />} />
          <Route path="profil/:id" element={<ProfileDetail />} />
          <Route path="listing" element={<ListingSignup />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
