// The video on the home page: a picture with a play button. The film and its subtitles load only after the tap.
for (const box of document.querySelectorAll('.film')) {
  const video = box.querySelector('video')
  const button = box.querySelector('.film-play')
  const note = box.parentElement.querySelector('.film-note')
  let started = false
  button.addEventListener('click', () => {
    started = true
    note.hidden = true
    button.hidden = true
    video.controls = true
    if (!video.querySelector('track')) {
      const track = document.createElement('track')
      Object.assign(track, { kind: 'subtitles', srclang: 'en', label: 'English', src: video.dataset.subtitles, default: true })
      video.append(track)
    }
    if (video.error) video.load()
    video.play().catch(() => {})
  })
  video.addEventListener('error', () => {
    if (!started) return
    note.hidden = false
    button.hidden = false
    video.controls = false
  })
}
