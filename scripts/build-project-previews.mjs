// Run from the portfolio repo with: node scripts/build-project-previews.mjs /path/to/ffmpeg
// Derive silent, lightweight previews from the portfolio's existing design evidence.
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ffmpeg = process.argv[2] ?? 'ffmpeg'
const publicDir = fileURLToPath(new URL('../public/', import.meta.url))
const output = join(publicDir, 'project-previews')
const scratch = mkdtempSync(join(tmpdir(), 'project-preview-edit-'))
const fps = 24
const width = 960
const height = 600
const dissolve = 8 / fps

const still = (source, duration, crop, treatment) => ({ source, duration, crop, treatment })
const clip = (source, start, duration, crop, treatment) => ({ source, start, duration, crop, treatment })

const projects = {
  crusoe: {
    matte: '141817',
    shots: [
      // Let visitors read the totals, then show the click that opens the charge details.
      { ...clip('crusoe/usage-cost-highlights-screen-only.mp4', 0.15, 2.6, '1280:668:0:0'), motionFrames: 1 },
      { ...clip('crusoe/usage-cost-highlights-screen-only.mp4', 4.38, 3.15, '1280:668:0:0'), motionFrames: 20 },
      still('images/crusoe/final-instances-empty.png', 2.45),
    ],
  },
  nexus: {
    matte: '10141b',
    shots: [
      still('narbl/nexus-workspace-neutral.png', 2.65),
      still('narbl/narbl-4.png', 2.15),
      still('narbl/narbl-7.png', 2),
    ],
  },
  neuranote: {
    matte: 'f4eff8',
    shots: [
      still('neuranote/landing-current.jpg', 1.65),
      clip('neuranote/workflow-chaptered.mp4', 0.8, 2.0),
      clip('neuranote/workflow-chaptered.mp4', 17.0, 2.0),
      clip('neuranote/workflow-chaptered.mp4', 24.8, 2.1),
    ],
  },
  trace: {
    matte: 'eaf0eb',
    shots: [
      still('trace/trace-evidence.jpg', 2.55),
      still('trace/trace-insight.jpg', 2.6),
      still('trace/trace-decision.jpg', 2.65),
    ],
  },
  tonipr: {
    matte: 'f8f0ef',
    shots: [
      still('tonipr/case-study/public-hero.png', 1.55),
      clip('tonipr/tonipr-centered-walkthrough.mp4', 2.9, 5.5),
    ],
  },
  krokos: {
    matte: 'eae9da',
    shots: [
      clip('krokos/redesign-site-walkthrough.mp4', 0.15, 2.6, '1280:790:0:0'),
      clip('krokos/redesign-site-walkthrough.mp4', 8.1, 2.6, '1280:790:0:0'),
      clip('krokos/redesign-site-walkthrough.mp4', 12.5, 2.25, '1280:790:0:0'),
    ],
  },
  habitat: {
    matte: 'eef2e9',
    shots: [
      still('habitat/habitat-hero.png', 1.75, '476:380:60:48', 'transparent'),
      clip('habitat/habitat-demo.mp4', 26.1, 5.9, '340:702:470:6', 'phone'),
    ],
  },
  spotify: {
    matte: '080909',
    shots: [clip('spotify/spotify-two-phone-prototype.webm', 1.1, 7.3)],
  },
  flowops: {
    matte: 'eaf0f7',
    shots: [still('flowops1.png', 2.45), still('flowops2.png', 2.45), still('flowops3.png', 2.2)],
  },
  marketpulse: {
    matte: '151f26',
    shots: [
      still('data-projects/marketpulse.jpg', 2.7, '1280:820:0:0'),
      still('data-projects/marketpulse.jpg', 2.75, '1100:720:180:535'),
    ],
  },
  atlasiq: {
    matte: 'e8eee4',
    shots: [
      still('data-projects/atlasiq.jpg', 2.7, '1440:920:0:0'),
      still('data-projects/atlasiq.jpg', 2.7, '1140:760:272:520'),
      still('data-projects/atlasiq.jpg', 2.2, '1140:735:272:1185'),
    ],
  },
  signalflow: {
    matte: 'e9efe8',
    shots: [
      still('data-projects/signalflow.jpg', 2.65, '1440:925:0:0'),
      still('data-projects/signalflow.jpg', 2.65, '1140:755:272:615'),
      still('data-projects/signalflow.jpg', 2.3, '1140:780:272:1370'),
    ],
  },
  'patient-journey': {
    matte: 'e9efeb',
    shots: [
      still('data-projects/patient-journey-dashboard.jpg', 2.65),
      still('data-projects/patient-journey-dashboard.jpg', 2.85, '1170:636:290:80'),
    ],
  },
  'diabetes-readmission': {
    matte: 'eceee7',
    shots: [
      still('data-projects/diabetes-readmission-evaluation.jpg', 2.75, '1468:880:0:0'),
      still('data-projects/diabetes-readmission-evaluation.jpg', 2.9, '1260:782:104:390'),
    ],
  },
}

function run(args) {
  const result = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' })
  if (result.error) throw result.error
  if (result.status !== 0) throw new Error('Preview encoding failed.')
}

function normalize(shot, matte) {
  const frames = Math.round(shot.duration * fps)
  const crop = shot.crop ? `crop=${shot.crop},` : ''
  if (shot.treatment === 'phone') {
    // Keep the original phone frame. Mask only the black corners outside its rounded silhouette.
    const alpha = "if(lte(hypot(max(0,abs(X-W/2)-(W/2-40)),max(0,abs(Y-H/2)-(H/2-40))),40),255,0)"
    return `[0:v]${crop}fps=${fps},format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='${alpha}',scale=-2:546[phone];` +
      `color=c=0x${matte}:s=${width}x${height}:r=${fps}[matte];[matte][phone]overlay=(W-w)/2:(H-h)/2:shortest=1,setsar=1[out]`
  }

  if (shot.treatment === 'transparent') {
    return `[0:v]${crop}format=rgba,scale=-2:540[art];` +
      `color=c=0x${matte}:s=${width}x${height}:r=${fps}[matte];[matte][art]overlay=(W-w)/2:(H-h)/2,setsar=1[out]`
  }

  const fit = `scale=920:554:force_original_aspect_ratio=decrease:force_divisible_by=2,pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2:color=0x${matte}`
  let move = `fps=${fps}`
  if (shot.start === undefined) {
    // Use a high-resolution canvas so the slow camera push moves smoothly.
    move = `scale=${width * 3}:${height * 3},zoompan=z='1+0.028*(1-cos(PI*on/${frames}))/2':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=${frames}:s=${width}x${height}:fps=${fps}`
  }
  if (shot.motionFrames !== undefined) {
    move += `,trim=end_frame=${shot.motionFrames},tpad=stop_mode=clone:stop=${frames - shot.motionFrames}`
  }
  return `[0:v]${crop}${fit},${move},setsar=1,format=yuv420p[out]`
}

function build(slug, project) {
  const parts = project.shots.map((shot, index) => {
    const frameCount = Math.round(shot.duration * fps)
    const path = join(scratch, `${slug}-${index}.mp4`)
    const seek = shot.start === undefined ? [] : ['-ss', String(shot.start)]
    const input = resolve(publicDir, shot.source)
    const graph = normalize(shot, project.matte)
    run([...seek, '-i', input, '-filter_complex_threads', '1', '-filter_complex', graph,
      '-map', '[out]', '-frames:v', String(frameCount), '-an', '-c:v', 'libx264', '-preset', 'fast', '-crf', '15', '-pix_fmt', 'yuv420p', path])
    return { path, duration: frameCount / fps }
  })

  // Return to the opening frame before looping, including for footage with hard cuts.
  const returnShot = join(scratch, `${slug}-return.mp4`)
  run(['-i', parts[0].path, '-vf', 'trim=end_frame=1,tpad=stop_mode=clone:stop_duration=0.75',
    '-t', '0.75', '-an', '-c:v', 'libx264', '-crf', '15', returnShot])
  parts.push({ path: returnShot, duration: 0.75 })

  let end = parts[0].duration
  const transitions = parts.slice(1).map(({ duration }, i) => {
    const offset = end - dissolve
    end += duration - dissolve
    const left = i === 0 ? '[0:v]' : `[v${i - 1}]`
    return `${left}[${i + 1}:v]xfade=transition=fade:duration=${dissolve.toFixed(4)}:offset=${offset.toFixed(4)}[v${i}]`
  })

  const out = join(output, `${slug}.mp4`)
  run([...parts.flatMap(part => ['-i', part.path]), '-filter_complex_threads', '1',
    '-filter_complex', transitions.join(';'), '-map', `[v${transitions.length - 1}]`, '-an', '-c:v', 'libx264',
    '-preset', 'slow', '-crf', '24', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out])
  run(['-i', out, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '82', join(output, `${slug}.webp`)])
  if (statSync(out).size > 900_000) throw new Error(`${slug} exceeds the 900 KB video budget.`)
  console.log(`${slug}: ${end.toFixed(1)}s, ${Math.round(statSync(out).size / 1000)} KB`)
}

try {
  mkdirSync(output, { recursive: true })
  for (const [slug, project] of Object.entries(projects)) {
    if (process.argv.length < 4 || process.argv.slice(3).includes(slug)) build(slug, project)
  }
} finally {
  rmSync(scratch, { recursive: true, force: true })
}
