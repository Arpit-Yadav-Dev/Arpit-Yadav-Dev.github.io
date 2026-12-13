/**
 * Labs: side projects built to explore AI-assisted development, shown as "pilot episodes".
 * Only describe what exists in each project's code.
 */
export type LabStatus = 'live' | 'local'

export interface LabLink {
  label: string
  href: string
}

export interface LabProject {
  id: string
  /** Pilot number shown on the panel, e.g. P01. */
  code: string
  title: string
  pitch: string
  problem: string
  features: string[]
  tech: string[]
  /** How it was built, when worth saying. */
  builtWith?: string
  status: LabStatus
  statusNote: string
  links: LabLink[]
  /** Which original illustration the panel shows (see components/labs). */
  visual: 'companion' | 'pipeline'
}

export const labsIntro = 'Pilot episodes: side projects I built to explore AI-assisted development.'

export const labs: LabProject[] = [
  {
    id: 'companion',
    code: 'P01',
    title: 'Companion',
    pitch:
      'A small desktop companion that walks onto your screen to remind you to drink water, rest your eyes and move, then walks back off.',
    problem:
      'Break reminders are easy to ignore during long screen sessions. Companion turns each one into a quick yes/no moment with a character instead of another notification.',
    features: [
      'Menu-bar / tray app with a live countdown to the next reminder and Active / Paused status',
      'An animated character walks on, asks in a speech bubble, reacts and walks off; the overlay is click-through except the character and its buttons',
      '11 built-in reminders (water, stretch, 20-20-20 eye rest, posture and more) plus custom ones, each with its own interval, active hours and snooze',
      'Snooze, pause, Do Not Disturb and idle-awareness that pauses while you are away',
      '35 characters: 14 drawn in SVG and shipped with the app, 21 downloadable; import .zip packs or build your own from video clips with a bundled tool',
      'Daily stats and streaks; fully offline, with no accounts or tracking',
    ],
    tech: [
      'Tauri v2',
      'Svelte 5',
      'TypeScript',
      'Rust',
      'Python',
      'Pillow',
      'NumPy',
      'FFmpeg',
      'GitHub Actions',
    ],
    builtWith:
      'Built AI-first with Claude Code: I directed and verified the work, including the Rust side.',
    status: 'live',
    statusNote: 'macOS & Windows · work in progress',
    links: [
      { label: 'Visit site', href: 'https://arpit-yadav-dev.github.io/companion/' },
      { label: 'GitHub', href: 'https://github.com/Arpit-Yadav-Dev/companion' },
    ],
    visual: 'companion',
  },
  {
    id: 'transcoder',
    code: 'P02',
    title: 'Local video transcoder + AI pipeline',
    pitch:
      'Drop a video in, get a streaming-ready HLS + DASH package out, with AI subtitles, translation and dubbing, all on one machine.',
    problem:
      'Preparing video for streaming usually means a cloud encoding service. This does it locally, AI steps included: no paid API, and the audio never leaves the machine.',
    features: [
      'Drag-and-drop uploads, a job queue that survives restarts, cancel mid-encode, and a library to play or delete results',
      'One FFmpeg pass builds every quality level; one segment set serves both HLS and DASH; never upscales, keeps the source aspect ratio',
      'Manifests declare the bitrates actually produced; poster, hover-scrub thumbnails, a preview clip and a plain MP4 alongside',
      'AI subtitles with Whisper, and offline translation that keeps the original timing',
      'AI dubbing: per-line speech fitted to each subtitle’s timing, a different voice per speaker, and the original dialogue removed from the background track',
    ],
    tech: [
      'Node.js',
      'FFmpeg',
      'x264',
      'HLS',
      'DASH',
      'WebVTT',
      'Python',
      'whisper.cpp',
      'Argos Translate',
      'Piper',
      'SpeechBrain',
      'Demucs',
    ],
    status: 'local',
    statusNote: 'Runs locally; needs FFmpeg and local AI models',
    links: [],
    visual: 'pipeline',
  },
]

/** What one transcode writes to disk (file names from the project). */
export const transcoderOutput = [
  'master.m3u8',
  'manifest.mpd',
  'subtitles/',
  'poster.jpg',
  'sprites.jpg',
  'thumbnails.vtt',
  'preview.mp4',
]

/** Stages of the transcoder diagram, left to right. */
export const transcoderPipeline = [
  { id: 'upload', label: 'Upload', detail: 'Drag & drop, queue' },
  { id: 'encode', label: 'FFmpeg encode', detail: 'HLS + DASH' },
  { id: 'thumbs', label: 'Thumbnails', detail: 'Poster, sprites' },
  { id: 'captions', label: 'Captions', detail: 'Whisper, translate' },
  { id: 'dubbing', label: 'Dubbing', detail: 'Voices per speaker' },
]
