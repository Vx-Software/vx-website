document.querySelectorAll('video[data-hls]').forEach((video) => {
  const source = video.querySelector('source')?.src;
  if (!source) return;

  const startPlayback = () => video.play().catch(() => {});
  if (video.canPlayType('application/vnd.apple.mpegurl')) {
    video.addEventListener('canplay', startPlayback, { once: true });
    return;
  }

  if (window.Hls?.isSupported()) {
    const hls = new Hls({ maxBufferLength: 30 });
    hls.loadSource(source);
    hls.attachMedia(video);
    hls.on(Hls.Events.MANIFEST_PARSED, startPlayback);
  }
});

const motionTargets = document.querySelectorAll('.intro, .services-heading, .service, .statement, .section-head, .project, .annotation-list, .xml-benefits, .closing, .contact, .site-footer');
motionTargets.forEach((element) => element.classList.add('motion-ready'));
const motionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('motion-in');
      motionObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
motionTargets.forEach((element) => motionObserver.observe(element));
