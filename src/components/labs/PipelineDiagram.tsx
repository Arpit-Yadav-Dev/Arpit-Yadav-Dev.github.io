import type { CSSProperties } from 'react'
import { transcoderOutput, transcoderPipeline } from '../../data/labs'

/**
 * The transcoder's stages as a small signal chain, with the same amber pulse as the
 * tech stack: left to right on wider panels, top to bottom on phones.
 */
export function PipelineDiagram({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      <p className="mb-5 flex items-center gap-2 text-sm text-fg-muted">
        <span aria-hidden="true" className="rounded-sm bg-fg/[0.08] px-2 py-0.5 text-fg">
          video.mp4
        </span>
        in
      </p>
      <ol aria-label="Pipeline" className="grid sm:grid-cols-5">
        {transcoderPipeline.map((step, i) => (
          <li
            key={step.id}
            className="pipe-step relative pb-6 pl-8 sm:pt-8 sm:pr-3 sm:pb-0 sm:pl-0"
            style={{ '--i': i } as CSSProperties}
          >
            <span aria-hidden="true" className="pipe-dot" />
            {i < transcoderPipeline.length - 1 && <span aria-hidden="true" className="pipe-seg" />}
            <span className="block font-display text-lg leading-tight font-bold uppercase">
              {step.label}
            </span>
            <span className="mt-0.5 block text-xs text-fg-muted">{step.detail}</span>
          </li>
        ))}
      </ol>
      <div className="mt-6 border-t border-line pt-4">
        <p className="text-sm text-fg-muted">Out: one portable package</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {transcoderOutput.map((file) => (
            <li key={file} className="rounded-sm bg-fg/[0.06] px-2 py-0.5 text-xs text-fg-muted">
              {file}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
