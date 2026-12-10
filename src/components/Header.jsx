import { Link, useLocation } from 'react-router-dom'
import { signOut, useSession } from '../lib/api'

export default function Header({ t, lang, setLang }) {
  const { account } = useSession()
  const { pathname } = useLocation()

  return (
    <header className="topbar">
      <div className="wrap topbar-inner">
        <Link to="/" className="brand brand--small">
          براعم<span className="brand-dot">.</span>
        </Link>
        <nav className="nav">
          <Link className={pathname === '/' ? 'nav-link nav-link--on' : 'nav-link'} to="/">
            {t('nav.content')}
          </Link>
          <Link className={pathname === '/accounts' ? 'nav-link nav-link--on' : 'nav-link'} to="/accounts">
            {t('nav.accounts')}
          </Link>
        </nav>
        <div className="topbar-side">
          <button className="ghost-btn" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>
            {t('lang.switch')}
          </button>
          {account && <span className="who">{account.email}</span>}
          <button className="ghost-btn" onClick={signOut}>
            {t('common.signOut')}
          </button>
        </div>
      </div>
    </header>
  )
}
