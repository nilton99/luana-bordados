export function pausarOutrosVideos(atual: HTMLVideoElement) {
  document.querySelectorAll("video").forEach((video) => {
    if (video !== atual) video.pause();
  });
}