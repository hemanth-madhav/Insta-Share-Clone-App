import { useState, useEffect, useCallback } from 'react';
import Slider from 'react-slick';
import { getJwtToken } from '../utils/auth';
import { Loader } from '../App';
import FailureView from './FailureView';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

export default function UserStories() {
  const [stories, setStories] = useState([]);
  const [apiStatus, setApiStatus] = useState('INITIAL');
  const [selectedStory, setSelectedStory] = useState(null);

  const fetchStories = useCallback(async () => {
    setApiStatus('IN_PROGRESS');
    const token = getJwtToken();
    const url = 'https://apis.ccbp.in/insta-share/stories';
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    try {
      const response = await fetch(url, options);
      if (response.ok) {
        const data = await response.json();
        const formattedData = data.users_stories.map((each) => ({
          userId: each.user_id,
          userName: each.user_name,
          storyUrl: each.story_url,
        }));
        setStories(formattedData);
        setApiStatus('SUCCESS');
      } else {
        setApiStatus('FAILURE');
      }
    } catch {
      setApiStatus('FAILURE');
    }
  }, []);

  useEffect(() => {
    fetchStories();
  }, [fetchStories]);

  const sliderSettings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 7,
    slidesToScroll: 2,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 6,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const renderLoadingView = () => (
    <div className="flex justify-center items-center py-8" id="stories-loader-wrapper">
      <div className="loader-container" data-testid="loader">
        <Loader color="gold" size={15} />
      </div>
    </div>
  );

  const renderFailureView = () => (
    <div className="py-2" id="stories-failure-wrapper">
      <FailureView onRetry={fetchStories} />
    </div>
  );

  const renderSuccessView = () => (
    <div className="px-4 py-3 bg-white border border-[#DBDBDB] rounded-md mb-6 relative" id="stories-success-outer">
      <Slider {...sliderSettings} className="stories-slick-slider">
        {stories.map((story) => (
          <div
            key={story.userId}
            onClick={() => setSelectedStory(story)}
            className="flex flex-col items-center justify-center p-2 text-center outline-none cursor-pointer group"
          >
            <div className="relative w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-[#FFDC80] via-[#F56040] to-[#E1306C] mb-2 mx-auto transition-transform group-hover:scale-105 active:scale-95 duration-200">
              <div className="w-full h-full rounded-full border border-white overflow-hidden bg-zinc-100">
                <img
                  src={story.storyUrl}
                  alt="user story"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <p className="text-xs text-[#262626] font-medium truncate max-w-[70px] mx-auto">
              {story.userName}
            </p>
          </div>
        ))}
      </Slider>
    </div>
  );

  return (
    <div className="w-full relative" id="user-stories-container">
      {apiStatus === 'IN_PROGRESS' && renderLoadingView()}
      {apiStatus === 'FAILURE' && renderFailureView()}
      {apiStatus === 'SUCCESS' && renderSuccessView()}

      {/* UserStoriesModal (Simple detail viewing of a story when clicked) */}
      {selectedStory && (
        <div className="fixed inset-0 z-50 bg-black/85 flex flex-col justify-center items-center p-4">
          <button
            type="button"
            onClick={() => setSelectedStory(null)}
            className="absolute top-6 right-6 text-white hover:text-zinc-300 font-semibold cursor-pointer text-lg font-mono focus:outline-none"
          >
            ✕ CLOSE
          </button>
          <div className="relative max-w-sm w-full bg-zinc-950 rounded-xl overflow-hidden p-3 flex flex-col items-center shadow-lg border border-zinc-800">
            {/* Modal Header */}
            <div className="flex items-center self-start mb-3 space-x-3 w-full">
              <div className="w-8 h-8 rounded-full border border-pink-500 overflow-hidden bg-zinc-900 flex-shrink-0">
                <img
                  src={selectedStory.storyUrl}
                  alt="story profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-white text-xs font-semibold truncate">
                {selectedStory.userName}
              </span>
            </div>

            {/* Simulated progress timer */}
            <div className="w-full h-0.5 bg-zinc-800 rounded-full mb-3 overflow-hidden">
              <div className="w-2/3 h-full bg-pink-500 animate-pulse rounded-full" />
            </div>

            {/* Story Large Image */}
            <div className="w-full aspect-[4/5] rounded-lg bg-zinc-900 overflow-hidden flex items-center justify-center">
              <img
                src={selectedStory.storyUrl}
                alt="user story"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
