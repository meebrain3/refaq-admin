import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { apiFetch } from '../lib/api'

export default function CategoryEditor({ t }) {
  const { id } = useParams()
  const [state, setState] = useState({ status: 'loading', error: null })
  const [form, setForm] = useState(null)
  const [saving, setSaving] = useState(false)
  const [note, setNote] = useState('')
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    apiFetch(`/api/admin/categories/${id}`)
      .then((data) => {
        const c = data.category
        setForm({
          name: c.name,
          rank: c.rank,
          cases: c.cases,
          pct: c.pct,
          normal: c.card.normal || '',
          say: (c.card.say || []).join('\n'),
          avoid: (c.card.avoid || []).join('\n'),
          mediaUrl: c.card.mediaUrl,
          mediaType: c.card.mediaType,
          mediaId: c.card.mediaId,
          stageId: c.stageId
        })
        setState({ status: 'ready', error: null })
      })
      .catch((error) => setState({ status: 'error', error: error.message }))
  }, [id])

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  async function save() {
    setSaving(true)
    setNote('')
    try {
      await apiFetch(`/api/admin/categories/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          name: form.name,
          rank: Number(form.rank),
          cases: Number(form.cases),
          pct: Number(form.pct),
          card_normal: form.normal,
          card_say: form.say,
          card_avoid: form.avoid
        })
      })
      setNote(t('common.saved'))
    } catch (error) {
      setNote(`${t('common.error')}: ${error.message}`)
    } finally {
      setSaving(false)
    }
  }

  async function upload(file) {
    if (!file) return
    setUploading(true)
    setNote('')
    try {
      const body = new FormData()
      body.append('file', file)
      body.append('category_id', id)
      const media = await apiFetch('/api/media', { method: 'POST', body })
      await apiFetch(`/api/admin/categories/${id}`, { method: 'PATCH', body: JSON.stringify({ media_id: media.id }) })
      setForm((f) => ({ ...f, mediaUrl: media.secureUrl, mediaId: media.id, mediaType: media.resourceType || 'image' }))
      setNote(t('cat.mediaStored'))
    } catch (error) {
      setNote(`${t('common.error')}: ${error.message}`)
    } finally {
      setUploading(false)
    }
  }

  async function removeMedia() {
    setNote('')
    try {
      await apiFetch(`/api/admin/categories/${id}`, { method: 'PATCH', body: JSON.stringify({ media_id: null }) })
      setForm((f) => ({ ...f, mediaUrl: null, mediaId: null }))
    } catch (error) {
      setNote(`${t('common.error')}: ${error.message}`)
    }
  }

  if (state.status === 'loading') return <main className="screen"><div className="wrap"><p className="hint">{t('common.loading')}</p></div></main>
  if (state.status === 'error') return <main className="screen"><div className="wrap"><p className="hint hint--error">{state.error}</p><Link className="btn" to="/">{t('common.back')}</Link></div></main>

  return (
    <main className="screen">
      <div className="wrap narrow">
        <div className="panel-head">
          <h1 className="page-title">{t('cat.title')}</h1>
          <span className="tag">{t('cat.stage')} {form.stageId}</span>
          <Link className="link" to="/">{t('common.back')}</Link>
        </div>

        <section className="panel">
          <div className="grid2">
            <label className="field">
              <span className="label">{t('cat.name')}</span>
              <input className="input" value={form.name} onChange={set('name')} />
            </label>
            <label className="field">
              <span className="label">{t('cat.rank')}</span>
              <input className="input" type="number" value={form.rank} onChange={set('rank')} />
            </label>
            <label className="field">
              <span className="label">{t('cat.cases')}</span>
              <input className="input" type="number" value={form.cases} onChange={set('cases')} />
            </label>
            <label className="field">
              <span className="label">{t('cat.pct')}</span>
              <input className="input" type="number" value={form.pct} onChange={set('pct')} />
            </label>
          </div>

          <label className="field">
            <span className="label">{t('cat.normal')}</span>
            <textarea className="input textarea" rows={3} value={form.normal} onChange={set('normal')} />
          </label>
          <label className="field">
            <span className="label">{t('cat.say')}</span>
            <textarea className="input textarea" rows={4} value={form.say} onChange={set('say')} />
          </label>
          <label className="field">
            <span className="label">{t('cat.avoid')}</span>
            <textarea className="input textarea" rows={4} value={form.avoid} onChange={set('avoid')} />
          </label>

          <div className="actions">
            <button className="btn" disabled={saving} onClick={save}>
              {saving ? t('common.saving') : t('common.save')}
            </button>
            {note && <span className="hint hint--soft">{note}</span>}
          </div>
        </section>

        <section className="panel">
          <h2 className="panel-title">{t('cat.media')}</h2>
          {form.mediaUrl ? (
            <div className="media-box">
              {form.mediaType === 'video' ? (
                <video className="media-preview" src={form.mediaUrl} controls />
              ) : (
                <img className="media-preview" src={form.mediaUrl} alt="" />
              )}
              <a className="hint" href={form.mediaUrl} target="_blank" rel="noreferrer">{form.mediaUrl}</a>
            </div>
          ) : (
            <p className="hint">{t('cat.noMedia')}</p>
          )}
          <div className="actions">
            <label className="btn btn--ghost">
              {uploading ? t('cat.uploading') : form.mediaUrl ? t('cat.replace') : t('cat.upload')}
              <input type="file" accept="image/*,video/*" hidden onChange={(e) => upload(e.target.files && e.target.files[0])} />
            </label>
            {form.mediaUrl && (
              <button className="danger-btn" onClick={removeMedia}>{t('cat.removeMedia')}</button>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}
