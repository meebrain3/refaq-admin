import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiFetch } from '../lib/api'

export default function Dashboard({ t }) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null })
  const [draft, setDraft] = useState({})
  const [busy, setBusy] = useState('')

  const load = useCallback(() => {
    setState({ status: 'loading', data: null, error: null })
    apiFetch('/api/admin/overview')
      .then((data) => setState({ status: 'ready', data, error: null }))
      .catch((error) => setState({ status: 'error', data: null, error: error.message }))
  }, [])

  useEffect(load, [load])

  async function addCategory(stageId) {
    const name = (draft[stageId] || '').trim()
    if (!name) return
    setBusy(stageId)
    try {
      await apiFetch('/api/admin/categories', { method: 'POST', body: JSON.stringify({ stage_id: stageId, name }) })
      setDraft((d) => ({ ...d, [stageId]: '' }))
      load()
    } catch (error) {
      setState((s) => ({ ...s, error: error.message }))
    } finally {
      setBusy('')
    }
  }

  async function removeCategory(id) {
    if (!window.confirm(t('common.deleteConfirm'))) return
    setBusy(String(id))
    try {
      await apiFetch(`/api/admin/categories/${id}`, { method: 'DELETE' })
      load()
    } catch (error) {
      setState((s) => ({ ...s, error: error.message }))
    } finally {
      setBusy('')
    }
  }

  if (state.status === 'loading') return <main className="screen"><div className="wrap"><p className="hint">{t('common.loading')}</p></div></main>
  if (state.status === 'error') {
    return (
      <main className="screen">
        <div className="wrap">
          <p className="hint hint--error">{t('common.error')}: {state.error}</p>
          <button className="btn" onClick={load}>{t('common.retry')}</button>
        </div>
      </main>
    )
  }

  const { stages, totals } = state.data

  return (
    <main className="screen">
      <div className="wrap">
        <div className="stats">
          <div className="stat"><span className="stat-num">{totals.stages}</span><span className="stat-label">{t('dash.stages')}</span></div>
          <div className="stat"><span className="stat-num">{totals.categories}</span><span className="stat-label">{t('dash.categories')}</span></div>
          <div className="stat"><span className="stat-num">{totals.withCards}</span><span className="stat-label">{t('dash.withCards')}</span></div>
          <div className="stat"><span className="stat-num">{totals.withMedia}</span><span className="stat-label">{t('dash.withMedia')}</span></div>
          <div className="stat"><span className="stat-num">{totals.accounts}</span><span className="stat-label">{t('dash.accounts')}</span></div>
        </div>

        {state.error && <p className="hint hint--error">{state.error}</p>}

        {stages.map((stage) => (
          <section className="panel" key={stage.id}>
            <div className="panel-head">
              <h2 className="panel-title">{stage.title}</h2>
              <span className="tag">{stage.id}</span>
              <span className="tag tag--soft">{stage.categories.length} {t('dash.categories')}</span>
            </div>

            <ul className="rows">
              {stage.categories.map((cat) => (
                <li className="row" key={cat.id}>
                  <span className="rank">{cat.rank}</span>
                  <span className="row-name">{cat.name}</span>
                  {cat.hasCard ? <span className="tag tag--ok">{t('dash.cardReady')}</span> : <span className="tag tag--soft">{t('dash.noCard')}</span>}
                  {cat.mediaUrl && <span className="tag tag--media">{t('dash.media')}</span>}
                  <Link className="link" to={`/category/${cat.id}`}>{t('cat.title')}</Link>
                  <button className="danger-btn" disabled={busy === String(cat.id)} onClick={() => removeCategory(cat.id)}>
                    {t('common.delete')}
                  </button>
                </li>
              ))}
              {stage.categories.length === 0 && <li className="hint">{t('dash.empty')}</li>}
            </ul>

            <div className="add-row">
              <input
                className="input"
                placeholder={t('dash.categoryName')}
                value={draft[stage.id] || ''}
                onChange={(e) => setDraft((d) => ({ ...d, [stage.id]: e.target.value }))}
              />
              <button className="btn btn--small" disabled={busy === stage.id} onClick={() => addCategory(stage.id)}>
                {t('dash.add')}
              </button>
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}
