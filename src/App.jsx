import { HashRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { useSession } from './lib/api'
import { useLang } from './lib/i18n'
import SignIn from './components/SignIn.jsx'
import Header from './components/Header.jsx'
import Dashboard from './components/Dashboard.jsx'
import CategoryEditor from './components/CategoryEditor.jsx'
import Accounts from './components/Accounts.jsx'

function Shell({ t, lang, setLang }) {
  return (
    <>
      <Header t={t} lang={lang} setLang={setLang} />
      <Outlet />
    </>
  )
}

function Gate({ t, lang, setLang }) {
  const { status, admin, error } = useSession()

  if (status === 'loading') return <SignIn t={t} checking />
  if (status === 'signed-in' && admin) return <Shell t={t} lang={lang} setLang={setLang} />
  if (status === 'signed-in' && !admin) return <SignIn t={t} notAdmin />
  return <SignIn t={t} error={status === 'error' ? error : null} />
}

function AuthLanding() {
  const { status, admin } = useSession()
  if (status === 'loading') return null
  if (status === 'signed-in' && admin) return <Navigate to="/" replace />
  return <Navigate to="/" replace />
}

export default function App() {
  const { lang, setLang, t } = useLang()

  return (
    <HashRouter>
      <Routes>
        <Route path="/auth" element={<AuthLanding />} />
        <Route path="/" element={<Gate t={t} lang={lang} setLang={setLang} />}>
          <Route index element={<Dashboard t={t} />} />
          <Route path="category/:id" element={<CategoryEditor t={t} />} />
          <Route path="accounts" element={<Accounts t={t} />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  )
}
