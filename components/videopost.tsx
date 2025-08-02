'use client';

import { useState } from 'react';
import React from 'react';
import { RiShareForwardFill } from "react-icons/ri";


interface VideoPostProps {
  videoUrl: string;
  username: string;
  caption: string;
  avatarUrl?: string;
  textColor?: string;
  initialLikes?: number;
  initialComments?: number;
  initialShares?: number;
}

const VideoPost: React.FC<VideoPostProps> = ({
  videoUrl,
  username,
  caption,
  avatarUrl,
  textColor = 'text-black',
  initialLikes = 0,
  initialComments = 0,
  initialShares = 0,
}) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [likes, setLikes] = useState(initialLikes);
  const [shares, setShares] = useState(initialShares);
  const [comments] = useState(initialComments);

  const handleLike = () => {
    setLiked(!liked);
    setLikes(prev => prev + (liked ? -1 : 1));
  };

  const handleShare = () => {
    navigator.clipboard.writeText(videoUrl);
    alert('Video link copied to clipboard!');
    setShares(prev => prev + 1);
  };

  const isYouTube = videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be');
  const getYouTubeId = () => {
    if (videoUrl.includes('/embed/')) {
      return videoUrl.split('/embed/')[1]?.split('?')[0];
    }
    const match = videoUrl.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/);
    return match?.[1];
  };

  const videoId = getYouTubeId();

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <img
            src={avatarUrl || `https://i.pravatar.cc/150?u=${username}`}
            alt="avatar"
            className="w-10 h-10 rounded-full object-cover"
          />
          <span className={`font-semibold capitalize ${textColor}`}>{username}</span>
        </div>
        <button className="text-gray-500 hover:text-black">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 12h.01M12 12h.01M18 12h.01" />
          </svg>
        </button>
      </div>

      {/* Video or Thumbnail */}
      <div className="relative w-full h-72 bg-black cursor-pointer" onClick={() => setShowVideo(true)}>
        {!showVideo ? (
          isYouTube && videoId ? (
            <img
              src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
              alt="thumbnail"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gray-800 flex items-center justify-center text-white">
              Click to play
            </div>
          )
        ) : isYouTube && videoId ? (
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
            title="video"
            frameBorder="0"
            allow="autoplay; encrypted-media"
            allowFullScreen
          ></iframe>
        ) : (
          <video className="w-full h-full" controls autoPlay>
            <source src={videoUrl} />
            Your browser does not support the video tag.
          </video>
        )}
        {!showVideo && (
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-6">
          {/* Like */}
          <button onClick={handleLike} className="flex items-center gap-1">
            <svg
              className={`w-6 h-6 ${liked ? 'text-red-600' : 'text-gray-700 hover:text-red-500'}`}
              fill={liked ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
            <span className="text-base font-semibold text-gray-600">{likes}</span>
          </button>

          {/* Comment */}
          <div className="flex items-center gap-1">
            <svg className="w-6 h-6 text-gray-700 hover:text-blue-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8h2a2 2 0 012 2v10l-4-4H7a2 2 0 01-2-2V8a2 2 0 012-2h2" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 12h.01" />
            </svg>
            <span className="text-base font-semibold text-gray-600">{comments}</span>
          </div>

          {/* Share */}
          <button onClick={handleShare} className="flex items-center gap-1">
                <RiShareForwardFill className="w-6 h-6 text-gray-700 hover:text-green-600"/>            
                <span className="text-base font-semibold text-gray-500">{shares}</span>
          </button>
        </div>

        {/* Save */}
        <button onClick={() => setSaved(!saved)}>
          <svg
            className={`w-6 h-6 ${saved ? 'text-yellow-500' : 'text-gray-700 hover:text-yellow-500'}`}
            fill={saved ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 5v14l7-7 7 7V5a2 2 0 00-2-2H7a2 2 0 00-2 2z" />
          </svg>
        </button>
      </div>

      {/* Caption */}
      <div className="px-4 pb-4">
        <p className={`text-sm ${textColor}`}>
          <span className="font-semibold mr-1">{username}</span>
          {caption}
        </p>
      </div>
    </div>
  );
};

export default VideoPost;
