import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react'
import { useRef, useState } from 'react'
import type { Frame } from '../projects'
import { asset } from '../site'

export function Gallery({ frames, name }: { frames: Frame[]; name: string }) {
  const [selected, setSelected] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const active = frames[selected]

  function step(direction: number) {
    setSelected(current => (current + direction + frames.length) % frames.length)
  }

  return <div className="gallery" aria-label={`${name} screenshot gallery`}>
    <h4>Project screenshots</h4>
    <button className="gallery-preview" type="button" onClick={event => {
      event.currentTarget.focus({ preventScroll: true })
      dialog.current?.showModal()
    }} aria-label={`Expand ${active.title}`}>
      <img key={active.src} className="gallery-image" src={asset(active.src)} alt={active.alt} width={active.width} height={active.height} loading="lazy" />
      <span className="expand-icon"><Expand size={19} aria-hidden="true" /></span>
    </button>
    <p className="gallery-caption" aria-live="polite"><span>{active.title}</span><span>{selected + 1} / {frames.length}</span></p>
    <div className="gallery-thumbnails" role="group" aria-label="Choose a screenshot">
      {frames.map((item, index) => (
        <button key={item.src} type="button" aria-label={item.title} aria-pressed={selected === index} onClick={() => setSelected(index)}>
          <img src={asset(item.src)} alt="" width={item.width} height={item.height} loading="lazy" />
        </button>
      ))}
    </div>
    <dialog
      className="lightbox"
      aria-label={`${name} expanded screenshots`}
      ref={dialog}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          step(event.key === 'ArrowLeft' ? -1 : 1)
        }
      }}
    >
      <div className="lightbox-inner">
        <div className="lightbox-header">
          <p aria-live="polite">{active.title} <span>{selected + 1} / {frames.length}</span></p>
          <button type="button" autoFocus className="icon-button" aria-label="Close screenshot" onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
        </div>
        <img key={active.src} className="gallery-image" src={asset(active.src)} alt={active.alt} width={active.width} height={active.height} loading="lazy" />
        <div className="lightbox-nav">
          <button type="button" className="icon-button" aria-label="Previous screenshot" onClick={() => step(-1)}><ArrowLeft aria-hidden="true" /></button>
          <button type="button" className="icon-button" aria-label="Next screenshot" onClick={() => step(1)}><ArrowRight aria-hidden="true" /></button>
        </div>
      </div>
    </dialog>
  </div>
}
