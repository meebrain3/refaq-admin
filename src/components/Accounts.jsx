import { useEffect, useState } from 'react'
import { apiFetch } from '../lib/api'

export default function Accounts({ t }) {
  const [state, setState] = useState({ status: 'loading', accounts: [], error: null })

  useEffect(() => {
    apiFetch('/api/admin/accounts')
      .then((data) => setState({ status: 'ready', accounts: data.accounts || [], error: null }))
      .catch((error) => setState({ status: 'error', accounts: [], error: error.message }))
  }, [])

  return (
    <main className="screen">
      <div className="wrap">
        <div className="panel-head">
          <h1 className="page-title">{t('accounts.title')}</h1>
          <span className="tag tag--soft">{state.accounts.length} {t('accounts.count')}</span>
        </div>
        <p className="hint hint--soft">{t('accounts.note')}</p>

        {state.status === 'loading' && <p className="hint">{t('common.loading')}</p>}
        {state.status === 'error' && <p className="hint hint--error">{state.error}</p>}
        {state.status === 'ready' && state.accounts.length === 0 && <p className="hint">{t('accounts.empty')}</p>}

        {state.accounts.length > 0 && (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>{t('accounts.email')}</th>
                  <th>{t('accounts.name')}</th>
                  <th>{t('accounts.schema')}</th>
                  <th>{t('accounts.created')}</th>
                  <th>{t('accounts.lastLogin')}</th>
                  <th>{t('accounts.children')}</th>
                  <th>{t('accounts.records')}</th>
                </tr>
              </thead>
              <tbody>
                {state.accounts.map((a) => (
                  <tr key={a.neon_schema}>
                    <td>{a.email}</td>
                    <td>{a.name}</td>
                    <td className="mono">{a.neon_schema}</td>
                    <td className="mono">{(a.created_at || '').slice(0, 10)}</td>
                    <td className="mono">{(a.last_login_at || '').slice(0, 16).replace('T', ' ')}</td>
                    <td className="mono">{a.children == null ? '—' : a.children}</td>
                    <td className="mono">{a.records == null ? '—' : a.records}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  )
}
