import { PaneCloseButton } from './PaneCloseButton'
import { useAnchoredProjects } from '../hooks/useAnchoredProjects'
import { useNonmodalDialog } from '../hooks/useNonmodalDialog'
import { useGlassDialogMotion } from '../hooks/useGlassDialogMotion'
import { useRef } from 'react'
import { contact } from '../content/portfolio'
import { withBase } from '../core/baseUrl'
export function InfoPanel({
  open,
  onClose,
  trigger,
  anchor,
  onReplay,
}: {
  open: boolean
  onClose: () => void
  trigger: React.RefObject<HTMLButtonElement | null>
  anchor: React.RefObject<HTMLDivElement | null>
  onReplay?: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const close = useGlassDialogMotion(dialog, open, onClose, trigger)
  useNonmodalDialog(dialog, open, close, trigger)
  useAnchoredProjects(dialog, anchor, open)
  return (
    <dialog
      id="info-panel"
      ref={dialog}
      className="hub-info experience-settings glass-window"
      data-glass-lens="window"
      aria-labelledby="info-title"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
    >
      <div className="settings-panel">
        <div className="settings-heading info-heading">
          <PaneCloseButton label="Close info" onClose={close} />
        </div>
        <div className="info-body">
          <img
            className="about-avatar"
            src={withBase('assets/profile/profile-v12-192.png')}
            srcSet={`${withBase('assets/profile/profile-v12-192.png')} 192w, ${withBase('assets/profile/profile-v12-512.png')} 512w`}
            sizes="160px"
            width="160"
            height="160"
            alt="User-selected luminous line character over a city"
          />
          <h2 id="info-title">
            John Paulo
            <br />
            Mendez.
          </h2>
          <p>
            I’m a dual major in Mathematics and Computer Science, and a
            developer for the Government of Canada.
          </p>
          <p className="info-location">Lethbridge, Canada</p>
          <div className="info-links">
            <a href={`mailto:${contact.email}`}>Email ↗</a>
            <a href={contact.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href={withBase('credits')}>Credits ↗</a>
          </div>
          {onReplay && (
            <button type="button" className="hub-text" onClick={onReplay}>
              Return to the start
            </button>
          )}
        </div>
      </div>
    </dialog>
  )
}
