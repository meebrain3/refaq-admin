import { signInUrl } from '../lib/api'

export default function SignIn({ t, error, checking, notAdmin }) {
  return (
    <main className="screen">
      <div className="wrap narrow">
        <div className="hero">
          <h1 className="brand">
            براعم<span className="brand-dot">.</span>
          </h1>
          <p className="lead">{t('app.subtitle')}</p>
        </div>

        <div className="panel">
          {checking ? (
            <p className="hint">{t('signin.checking')}</p>
          ) : (
            <>
              <p className="hint">{t('signin.body')}</p>
              {notAdmin && <p className="hint hint--error">{t('signin.notAdmin')}</p>}
              {error && <p className="hint hint--error">{error}</p>}
              <a className="btn" href={signInUrl()}>
                {t('signin.button')}
              </a>
            </>
          )}
        </div>
      </div>
    </main>
  )
}
