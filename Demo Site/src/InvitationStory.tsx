import { useCallback, useEffect, useRef, useState } from 'react'
import invitationData from './config/invitation.json'
import type { InvitationConfig } from './types/invitation'
import { FloatingPetals } from './components/FloatingPetals'
import { Flourish } from './components/Flourish'
import { HostNames } from './components/HostNames'
import { MapPinIcon } from './components/MapPinIcon'
import { useParallax } from './hooks/useParallax'
import { useReveal } from './hooks/useReveal'
import './styles/invitation.css'

const config = invitationData as InvitationConfig

function splitLines(text: string) {
  return text.split('\n').map((line, i, arr) => (
    <span key={i}>
      {line}
      {i < arr.length - 1 && <br />}
    </span>
  ))
}

export default function InvitationStory() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [loaderReady, setLoaderReady] = useState(false)
  const [coverReady, setCoverReady] = useState(false)
  const [coverVisible, setCoverVisible] = useState(true)
  const [coverEntering, setCoverEntering] = useState(false)
  const [welcomeArriving, setWelcomeArriving] = useState(false)
  const [opened, setOpened] = useState(false)
  const [muted, setMuted] = useState(false)
  useReveal(String(opened))
  useParallax()

  useEffect(() => {
    document.title = config.meta.title
    const root = document.documentElement
    Object.entries(config.theme).forEach(([key, value]) => {
      root.style.setProperty(`--${key}`, value)
    })
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaderReady(true), 1200)
    return () => clearTimeout(timer)
  }, [])

  const playMusic = useCallback(async () => {
    if (!config.audio.enabled || !audioRef.current) return
    try {
      audioRef.current.muted = muted
      await audioRef.current.play()
    } catch {
      /* autoplay may be blocked until user gesture */
    }
  }, [muted])

  const openInvitation = useCallback(() => {
    if (opened || coverEntering) return
    setOpened(true)
    setCoverEntering(true)
    void playMusic()
    window.setTimeout(() => {
      setWelcomeArriving(true)
    }, 80)
    window.setTimeout(() => {
      setCoverVisible(false)
      setCoverEntering(false)
      document.getElementById('welcome')?.scrollIntoView({ behavior: 'smooth' })
    }, 1550)
  }, [coverEntering, opened, playMusic])

  const toggleMute = () => {
    setMuted((m) => {
      const next = !m
      if (audioRef.current) audioRef.current.muted = next
      return next
    })
  }

  const { cover, welcome, details, blessing, gallery, thanks } = config

  return (
    <main className="a-story">
      {config.audio.enabled && (
        <audio ref={audioRef} src={config.audio.src} loop preload="auto" playsInline />
      )}

      <div className={`a-loader ${loaderReady ? 'is-ready' : ''}`} aria-hidden={loaderReady}>
        <span className="a-kolam" />
        <p>{config.meta.loaderText}</p>
      </div>

      {opened && (
        <button
          type="button"
          className="a-mute"
          onClick={toggleMute}
          aria-label={muted ? 'Unmute invitation music' : 'Mute invitation music'}
        >
          {muted ? '♪' : '♫'}
        </button>
      )}

      {coverVisible && (
        <section
          className={`a-cover ${coverReady ? 'is-ready' : ''} ${coverEntering ? 'is-entering' : ''}`}
        >
          <img alt={cover.image.alt} className="a-cover-art" src={cover.image.src} />
          <div className="a-cover-shade" />
          <FloatingPetals className="a-cover-petals" count={7} />
          <div className="a-cover-copy">
            <span className="a-label">{cover.label}</span>
            <h1>{splitLines(cover.heading)}</h1>
            <HostNames hosts={cover.hosts} />
            <button type="button" disabled={opened} onClick={openInvitation}>
              {cover.buttonText} <b>✦</b>
            </button>
            <small className="a-cover-cue">
              {cover.scrollCue} <b>↓</b>
            </small>
          </div>
        </section>
      )}

      <section
        className={`a-scene a-welcome ${welcomeArriving ? 'is-arriving' : ''}`}
        id="welcome"
      >
        <img alt="" className="a-bg" src={welcome.background} />
        <div className="a-welcome-wash" />
        <FloatingPetals />
        <div className="a-welcome-copy a-reveal">
          <span className="a-label">{welcome.label}</span>
          <h2>
            <HostNames hosts={welcome.hosts} stacked />
          </h2>
          <p>{welcome.inviteLine}</p>
          <Flourish />
          <h3>{welcome.eventName}</h3>
          <small>{welcome.tagline}</small>
        </div>
        <div className="a-couple">
          <img alt={welcome.coupleImage.alt} src={welcome.coupleImage.src} />
        </div>
        <a className="a-next" href={welcome.nextLink.href}>
          {welcome.nextLink.text} <b>↓</b>
        </a>
      </section>

      <section className="a-scene a-details" id="details">
        <img alt="" className="a-bg a-date-bg" src={details.background} loading="lazy" />
        <div className="a-detail-shade" />
        <div className="a-detail-copy a-reveal">
          <span className="a-label">{details.label}</span>
          <div className="a-date">
            <b>{details.date.day}</b>
            <span>
              {details.date.month}
              <small>
                {details.date.weekday} · {details.date.year}
              </small>
            </span>
          </div>
          <Flourish />
          <p className="a-time">{details.time}</p>
          <div className="a-venue">
            <small>{details.venue.prefix}</small>
            <h2 className="a-venue-long">{details.venue.name}</h2>
            <p>{details.venue.location}</p>
          </div>
          <div className="a-actions">
            <a
              className="a-button a-button-dark"
              href={details.actions.map.href}
              target="_blank"
              rel="noreferrer"
            >
              <MapPinIcon /> {details.actions.map.label}
            </a>
            <a
              className="a-link"
              href={details.actions.calendar.href}
              target="_blank"
              rel="noreferrer"
            >
              {details.actions.calendar.label}
            </a>
          </div>
        </div>
      </section>

      <section className="a-scene a-blessing" id="blessing">
        <img alt="" className="a-bg" src={blessing.background} />
        <div className="a-blessing-shade" />
        <div className="a-blessing-copy a-reveal">
          <span className="a-label">{blessing.label}</span>
          <h2>{splitLines(blessing.heading)}</h2>
          <p>{blessing.body}</p>
          <div className="a-traditions">
            {blessing.traditions.map((t) => (
              <span key={t.text}>
                <b>{t.icon}</b> {t.text}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="a-scene a-gallery" id="gallery">
        <div className="a-gallery-inner">
          <div className="a-gallery-head a-reveal">
            <span className="a-label">{gallery.label}</span>
            <h2>{gallery.heading}</h2>
            <Flourish />
            <p>{gallery.subheading}</p>
          </div>
          <div className="a-gallery-grid">
            {gallery.photos.map((photo) => (
              <figure key={photo.src} className={`a-gallery-photo a-reveal ${photo.className}`}>
                <img alt={photo.alt} className="a-gallery-img" src={photo.src} loading="lazy" />
              </figure>
            ))}
          </div>
          {gallery.nextLink && (
            <a className="a-next a-gallery-next" href={gallery.nextLink.href}>
              {gallery.nextLink.text} <b>↓</b>
            </a>
          )}
        </div>
      </section>

      <section className="a-scene a-thanks" id="thanks">
        <img alt="" className="a-bg" src={thanks.background} loading="lazy" />
        <div className="a-thanks-shade" />
        <div className="a-thanks-copy a-reveal">
          <span className="a-label">{thanks.label}</span>
          <h2>{thanks.heading}</h2>
          <Flourish />
          <p>{thanks.message}</p>
          <h3 className="a-thanks-names">
            <HostNames hosts={thanks.hosts} stacked />
          </h3>
          <small>{thanks.footerLine}</small>
        </div>
      </section>

      {/* Preload cover image then show cover animation */}
      <img
        alt=""
        hidden
        src={cover.image.src}
        onLoad={() => setCoverReady(true)}
      />
    </main>
  )
}