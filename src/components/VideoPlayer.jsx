import React, { useRef, useState, useEffect } from 'react';
import { FiVolumeX, FiVolume2 } from 'react-icons/fi';
import { FaPlay } from 'react-icons/fa';

const VideoPlayer = ({ src, autoPlay = true, thumbnail }) => {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(autoPlay);

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(error => {
          console.log("Playback prevented:", error);
        });
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying]);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const handlePlay = () => {
    setIsPlaying(true);
  };

  return (
    <div className="relative rounded-none overflow-hidden shadow-2xl border border-slate-200 group bg-black">
      <video
        ref={videoRef}
        src={src}
        className="w-full h-auto object-cover"
        loop
        playsInline
        muted={isMuted}
        controls={isPlaying} 
      />
      
      {/* Thumbnail Overlay */}
      {!isPlaying && thumbnail && (
        <div 
          className="absolute inset-0 z-30 cursor-pointer group-hover:scale-105 transition-transform duration-700"
          onClick={handlePlay}
        >
          <img src={thumbnail} alt="Thumbnail" className="w-full h-full object-cover" />
          <div className="absolute inset-0 flex items-center justify-center transition-all">
             {/* Custom Dark Play Button matching screenshot */}
             <div className="w-16 h-11 bg-black/80 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/10 group-hover:bg-red-600 transition-colors duration-300 shadow-2xl">
                <FaPlay className="text-white text-xl ml-1" />
             </div>
          </div>
        </div>
      )}

      {/* Overlay Mute Button (Only valid if playing and we want custom controls overlay, 
          but if we switch to native controls after play, we might not need this. 
          Let's keep it if we want custom look, but usually user wants native controls after play. 
          I added `controls={isPlaying}` above to enable native controls once playing.) */}
      {isPlaying && (
        <button
            onClick={toggleMute}
            className="absolute top-4 left-4 bg-black/60 hover:bg-black/80 text-white px-3 py-1.5 rounded-full flex items-center gap-2 text-xs font-semibold backdrop-blur-sm transition-all z-20"
        >
            {isMuted ? <FiVolumeX size={14} /> : <FiVolume2 size={14} />}
            {isMuted ? 'Mute' : 'Listening'}
        </button>
      )}
    </div>
  );
};

export default VideoPlayer;
