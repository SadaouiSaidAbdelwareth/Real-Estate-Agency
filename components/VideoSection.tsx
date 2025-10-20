import React, { useState } from 'react';

const videos = [
  { 
    id: '1',
    thumbnail: '/assets/video1-thumb.jpg', // tu peux mettre une image ou la laisser vide
    title: 'Résidence Paradise',
    location: 'Hydra',
    year: 2023,
    videoUrl: '/assets/video1.mp4'
  },
  { 
    id: '2',
    thumbnail: '/assets/video2-thumb.jpg',
    title: 'Les Balcons d\'Alger',
    location: 'El Biar',
    year: 2022,
    videoUrl: '/assets/video2.mp4'
  },
];

const VideoModal: React.FC<{ videoUrl: string; onClose: () => void }> = ({ videoUrl, onClose }) => (
  <div
    className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center"
    onClick={onClose}
  >
    <div
      className="relative w-full max-w-4xl"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={onClose}
        className="absolute -top-10 right-0 text-white text-3xl"
      >
        &times;
      </button>
      <div className="aspect-w-16 aspect-h-9">
        <video
          src={videoUrl}
          controls
          autoPlay
          className="w-full h-full rounded-xl"
        />
      </div>
    </div>
  </div>
);

const VideoSection: React.FC = () => {
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  return (
    <section id="realisations" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-heading font-bold text-center text-gray-800 mb-4">
          Découvrez Nos Projets en Vidéo
        </h2>
        <p className="text-lg text-center text-gray-500 mb-12">
          Une immersion visuelle dans nos réalisations
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {videos.map((video) => (
            <div
              key={video.id}
              className="rounded-xl overflow-hidden shadow-lg group cursor-pointer"
              onClick={() => setPlayingVideo(video.videoUrl)}
            >
              <div className="relative">
                <img
                  src={video.thumbnail || 'https://picsum.photos/seed/vid1/800/450'}
                  alt={video.title}
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="40"
                      height="40"
                      viewBox="0 0 24 24"
                      fill="white"
                      stroke="white"
                      strokeWidth="1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="p-6 bg-white">
                <h3 className="text-xl font-bold font-heading">{video.title}</h3>
                <p className="text-gray-500">
                  {video.location} • {video.year}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {playingVideo && (
        <VideoModal
          videoUrl={playingVideo}
          onClose={() => setPlayingVideo(null)}
        />
      )}
    </section>
  );
};

export default VideoSection;
