import { useEffect, useRef } from 'react';

export default function WorkVideo() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const limitToFirstFourSeconds = () => {
      if (video.currentTime >= 4) {
        video.currentTime = 0;
      }
    };
    video.addEventListener('timeupdate', limitToFirstFourSeconds);
    return () => video.removeEventListener('timeupdate', limitToFirstFourSeconds);
  }, []);

  return (
    <div className="worker-video-wrap">
      <video
        ref={videoRef}
        src="/worker.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="正在工作的 3D 卡通人物视频"
      />
    </div>
  );
}
