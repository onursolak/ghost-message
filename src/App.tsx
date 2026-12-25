import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './components/Layout.tsx'
import CreateMessage from './pages/CreateMessage.tsx'
import Home from './pages/Home.tsx'
import NotFound from './pages/NotFound.tsx'
import ViewMessage from './pages/ViewMessage.tsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="create-message" element={<CreateMessage />} />
          <Route path="view-message/:hash" element={<ViewMessage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
