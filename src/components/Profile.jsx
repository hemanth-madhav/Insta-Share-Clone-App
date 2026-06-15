import { useState } from 'react';
import { Grid, Camera } from 'lucide-react';

export default function Profile({ profileData, type }) {
  const {
    userId,
    userName,
    profilePic,
    followersCount,
    followingCount,
    userBio,
    postsCount,
    posts,
    stories,
  } = profileData;

  const [selectedStory, setSelectedStory] = useState(null);

  const isMyProfile = type === 'my';

  const avatarAlt = isMyProfile ? 'my profile' : 'user profile';
  const storyAlt = isMyProfile ? 'my story' : 'user story';
  const postAlt = isMyProfile ? 'my post' : 'user post';

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8" id="profile-layout-root">
      {/* Upper Info Card */}
      <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-14 border-b border-[#DBDBDB] pb-10 mb-8" id="profile-upper-row">
        {/* Profile Pic */}
        <div className="flex-shrink-0 mb-6 md:mb-0">
          <div className="w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden p-1 bg-[#FAFAFA] border border-[#DBDBDB] hover:brightness-95 transition-all">
            <img
              src={profilePic}
              alt={avatarAlt}
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>

        {/* Text descriptions */}
        <div className="flex-1 text-center md:text-left space-y-4" id="profile-text-content">
          <div className="flex flex-col md:flex-row md:items-center space-y-3 md:space-y-0 md:space-x-4">
            <h1 className="text-xl md:text-2xl font-light text-[#262626] font-sans tracking-wide">
              {userId}
            </h1>
            {isMyProfile && (
              <span className="inline-flex self-center md:self-auto items-center px-3 py-1 text-xs font-semibold text-[#405DE6] bg-[#405DE6]/10 border border-[#405DE6]/30 rounded-full font-sans">
                Logged In User
              </span>
            )}
          </div>

          {/* Numerical Analytics metrics */}
          <div className="flex justify-center md:justify-start items-center space-x-8 text-sm" id="profile-stats-row">
            <div>
              <span className="font-semibold text-[#262626] font-sans">{postsCount}</span>{' '}
              <span className="text-zinc-550 font-sans">posts</span>
            </div>
            <div>
              <span className="font-semibold text-[#262626] font-sans">{followersCount}</span>{' '}
              <span className="text-zinc-550 font-sans">followers</span>
            </div>
            <div>
              <span className="font-semibold text-[#262626] font-sans">{followingCount}</span>{' '}
              <span className="text-zinc-550 font-sans">following</span>
            </div>
          </div>

          {/* Bio text block */}
          <div className="space-y-1.5 pt-1 text-center md:text-left" id="profile-bio-box">
            <p className="text-sm font-semibold text-[#262626] font-sans">{userName}</p>
            <p className="text-sm text-zinc-600 leading-relaxed font-sans max-w-lg mx-auto md:mx-0 whitespace-pre-line">
              {userBio}
            </p>
          </div>
        </div>
      </div>

      {/* Circle stories showcase */}
      {stories && stories.length > 0 && (
        <div className="mb-10" id="profile-stories-row">
          <h3 className="text-xs font-semibold text-[#262626]/60 uppercase tracking-widest mb-4 font-sans px-1">
            Stories
          </h3>
          <div className="flex items-center space-x-5 overflow-x-auto pb-4 scrollbar-thin">
            {stories.map((story) => (
              <button
                key={story.id}
                type="button"
                onClick={() => setSelectedStory(story)}
                className="flex-shrink-0 flex flex-col items-center justify-center space-y-1.5 focus:outline-none cursor-pointer"
              >
                <div className="w-14 h-14 rounded-full p-[2px] bg-gradient-to-tr from-[#FFDC80] via-[#F56040] to-[#E1306C] overflow-hidden hover:scale-105 duration-200 transition-transform">
                  <div className="w-full h-full rounded-full border border-white overflow-hidden bg-[#FAFAFA]">
                    <img
                      src={story.image}
                      alt={storyAlt}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Profiles Posts Tabs */}
      <div className="border-t border-[#DBDBDB] pt-3" id="posts-tabs-bar">
        <div className="flex justify-center space-x-12 mb-6">
          <button
            type="button"
            className="flex items-center space-x-1.5 text-[#262626] border-t border-[#262626] -mt-3.5 pt-3 text-xs font-bold tracking-widest uppercase font-sans focus:outline-none"
          >
            <Grid size={14} />
            <span>Posts</span>
          </button>
        </div>

        {/* Grid display */}
        {posts && posts.length > 0 ? (
          <div className="grid grid-cols-3 gap-1 md:gap-4" id="profile-posts-grid">
            {posts.map((post) => (
              <div
                key={post.id}
                className="group relative aspect-square w-full bg-[#FAFAFA] overflow-hidden rounded-md border border-[#DBDBDB] hover:brightness-95 transition-all"
              >
                <img
                  src={post.image}
                  alt={postAlt}
                  className="w-full h-full object-cover select-none object-center"
                />
                <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white" />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 px-4 text-center border border-dashed border-[#DBDBDB] rounded-md bg-[#FAFAFA]" id="profile-no-posts">
            <Camera size={40} className="text-zinc-400 mb-3" />
            <h4 className="text-sm font-semibold text-[#262626] font-sans mb-1">
              No Posts Yet
            </h4>
            <p className="text-xs text-zinc-400 font-sans">
              When {userName} shares photos, they will appear here.
            </p>
          </div>
        )}
      </div>

      {/* Profile Stories Modal Viewer */}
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
                  src={profilePic}
                  alt={avatarAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-white text-xs font-semibold truncate">
                {userName}
              </span>
            </div>

            {/* Simulated progress timer */}
            <div className="w-full h-0.5 bg-zinc-800 rounded-full mb-3 overflow-hidden">
              <div className="w-2/3 h-full bg-pink-500 animate-pulse rounded-full" />
            </div>

            {/* Story Large Image */}
            <div className="w-full aspect-[4/5] rounded-lg bg-zinc-900 overflow-hidden flex items-center justify-center">
              <img
                src={selectedStory.image}
                alt={storyAlt}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
