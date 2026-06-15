import { useState, useEffect, useCallback } from 'react';
import { getJwtToken } from '../utils/auth';
import { Loader } from '../App';
import FailureView from './FailureView';
import Post from './Post';
import { useSearch } from '../SearchContext';

export default function PostsList() {
  const { activeSearchQuery } = useSearch();
  const [posts, setPosts] = useState([]);
  const [apiStatus, setApiStatus] = useState('INITIAL');

  // Unified fetch that checks if activeSearchQuery is set
  const fetchPosts = useCallback(async () => {
    setApiStatus('IN_PROGRESS');
    const token = getJwtToken();

    let url = 'https://apis.ccbp.in/insta-share/posts';
    if (activeSearchQuery.trim() !== '') {
      url = `https://apis.ccbp.in/insta-share/posts?search=${encodeURIComponent(
        activeSearchQuery.trim()
      )}`;
    }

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
        const formattedPosts = data.posts.map((item) => ({
          postId: item.post_id,
          userId: item.user_id,
          userName: item.user_name,
          profilePic: item.profile_pic,
          postDetails: {
            imageUrl: item.post_details.image_url,
            caption: item.post_details.caption,
          },
          likesCount: item.likes_count,
          comments: (item.comments || []).map((c) => ({
            userId: c.user_id,
            userName: c.user_name,
            comment: c.comment,
          })),
          createdAt: item.created_at,
          isLiked: false, // starts un-liked by the logged-in user
        }));
        setPosts(formattedPosts);
        setApiStatus('SUCCESS');
      } else {
        setApiStatus('FAILURE');
      }
    } catch {
      setApiStatus('FAILURE');
    }
  }, [activeSearchQuery]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const renderLoadingView = () => (
    <div className="flex justify-center items-center py-24" id="posts-loader-wrapper">
      <div className="loader-container" data-testid="loader">
        <Loader color="gold" size={15} />
      </div>
    </div>
  );

  const renderFailureView = () => <FailureView onRetry={fetchPosts} />;

  const renderSuccessView = () => {
    // If we're searching and the search returned 0 results, show empty state
    if (posts.length === 0) {
      if (activeSearchQuery.trim() !== '') {
        return (
          <div className="flex flex-col items-center justify-center py-20 px-4 text-center" id="search-empty-state">
            <img
              src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-no-search-results-img.png"
              alt="search not found"
              className="w-56 h-auto mb-6 opacity-90 object-contain"
            />
            <h1 className="text-xl font-bold text-zinc-800 mb-2 font-sans">
              Search Results Not Found
            </h1>
            <p className="text-sm text-zinc-500 max-w-xs font-sans">
              Try another search parameter or keyword.
            </p>
          </div>
        );
      }
      return (
        <div className="text-center py-16 text-zinc-500 font-sans">No posts in feed</div>
      );
    }

    return (
      <div className="space-y-6" id="posts-feed-success-inner">
        {activeSearchQuery.trim() !== '' && (
          <h2 className="text-lg font-bold text-zinc-800 mb-4 px-2 font-sans">
            Search Results for "{activeSearchQuery}"
          </h2>
        )}
        {posts.map((post) => (
          <Post key={post.postId} post={post} />
        ))}
      </div>
    );
  };

  return (
    <div className="w-full relative" id="posts-list-outer-container">
      {apiStatus === 'IN_PROGRESS' && renderLoadingView()}
      {apiStatus === 'FAILURE' && renderFailureView()}
      {apiStatus === 'SUCCESS' && renderSuccessView()}
    </div>
  );
}
