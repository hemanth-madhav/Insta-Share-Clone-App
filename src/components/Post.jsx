import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getJwtToken } from '../utils/auth';
import { BsHeart } from 'react-icons/bs';
import { FcLike } from 'react-icons/fc';
import { MessageSquare, Send } from 'lucide-react';

export default function Post({ post }) {
  const [isLiked, setIsLiked] = useState(post.isLiked || false);
  const [likesCount, setLikesCount] = useState(post.likesCount);
  const [comments, setComments] = useState(post.comments || []);
  const [newCommentVal, setNewCommentVal] = useState('');

  const handleLikeToggle = async () => {
    const nextLikedState = !isLiked;
    setIsLiked(nextLikedState);
    setLikesCount((prev) => (nextLikedState ? prev + 1 : prev - 1));

    const token = getJwtToken();
    const url = `https://apis.ccbp.in/insta-share/posts/${post.postId}/like`;
    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        like_status: nextLikedState,
      }),
    };

    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        // Rollback state on error
        setIsLiked(!nextLikedState);
        setLikesCount((prev) => (!nextLikedState ? prev + 1 : prev - 1));
      }
    } catch {
      // Rollback state on error
      setIsLiked(!nextLikedState);
      setLikesCount((prev) => (!nextLikedState ? prev + 1 : prev - 1));
    }
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (newCommentVal.trim() === '') return;

    // Simulate appending comment locally
    const commentObj = {
      userId: 'rahul', // default logged-in user
      userName: 'Rahul',
      comment: newCommentVal.trim(),
    };

    setComments((prev) => [...prev, commentObj]);
    setNewCommentVal('');
  };

  return (
    <div
      data-testid="postItem"
      className="post-item bg-white border border-[#DBDBDB] rounded-md overflow-hidden mb-6 w-full max-w-xl mx-auto"
      id={`post-${post.postId}`}
    >
      {/* Header Info */}
      <div className="flex items-center justify-between p-4 border-b border-[#DBDBDB]">
        <div className="flex items-center space-x-3">
          <Link to={`/users/${post.userId}`} className="flex-shrink-0">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-[#DBDBDB] bg-zinc-50 hover:brightness-95 transition-all">
              <img
                src={post.profilePic}
                alt="post author profile"
                className="w-full h-full object-cover"
              />
            </div>
          </Link>
          <div className="flex flex-col">
            <Link
              to={`/users/${post.userId}`}
              className="text-sm font-semibold text-[#262626] hover:text-[#405DE6] hover:underline transition-colors animate-fade-in"
            >
              {post.userName}
            </Link>
            <span className="text-[10px] text-zinc-400 font-mono">{post.createdAt}</span>
          </div>
        </div>
      </div>

      {/* Main Post Image */}
      <div className="relative aspect-square w-full bg-[#FAFAFA] overflow-hidden border-b border-[#DBDBDB] flex justify-center items-center">
        <img
          src={post.postDetails.imageUrl}
          alt="post"
          className="w-full h-full object-cover select-none"
        />
      </div>

      {/* Interactions Drawer */}
      <div className="p-4 space-y-3">
        {/* Buttons (Like, Comment, etc) */}
        <div className="flex items-center space-x-4">
          {isLiked ? (
            <button
              type="button"
              data-testid="unLikeIcon"
              onClick={handleLikeToggle}
              className="text-red-500 hover:scale-110 active:scale-90 transition-transform cursor-pointer focus:outline-none"
            >
              <FcLike size={24} />
            </button>
          ) : (
            <button
              type="button"
              data-testid="likeIcon"
              onClick={handleLikeToggle}
              className="text-[#262626] hover:text-red-500 hover:scale-110 active:scale-90 transition-transform cursor-pointer focus:outline-none"
            >
              <BsHeart size={22} />
            </button>
          )}

          <div className="text-zinc-650 hover:text-[#262626] active:scale-95 transition-transform" id="comment-trigger-icon">
            <MessageSquare size={22} />
          </div>
        </div>

        {/* Likes Count */}
        <p className="text-sm font-semibold text-[#262626]" id="post-likes-display">
          {likesCount} likes
        </p>

        {/* Caption */}
        <div className="text-sm text-zinc-805 leading-relaxed font-sans" id="post-caption-box">
          <Link to={`/users/${post.userId}`} className="font-semibold text-[#262626] hover:underline mr-2">
            {post.userName}
          </Link>
          {post.postDetails.caption}
        </div>

        {/* Comments Section */}
        {comments.length > 0 && (
          <div className="space-y-1.5 pt-2 border-t border-[#DBDBDB]/50" id="post-comments-container">
            {comments.map((cmt, idx) => (
              <p
                key={`${cmt.userName}-${idx}`}
                className="text-xs text-zinc-650 font-sans leading-snug"
              >
                <Link to={`/users/${cmt.userId}`} className="font-semibold text-[#262626] hover:underline mr-1.5">
                  {cmt.userName}
                </Link>
                <span>{cmt.comment}</span>
              </p>
            ))}
          </div>
        )}

        {/* Quick Comment Input Form */}
        <form
          onSubmit={handleAddComment}
          className="flex items-center border-t border-[#DBDBDB] pt-3 mt-3 w-full"
          id={`comment-form-${post.postId}`}
        >
          <input
            type="text"
            placeholder="Add a comment..."
            value={newCommentVal}
            onChange={(e) => setNewCommentVal(e.target.value)}
            className="flex-1 bg-transparent border-none text-xs text-[#262626] focus:outline-none placeholder:text-gray-400 py-1"
          />
          <button
            type="submit"
            disabled={newCommentVal.trim() === ''}
            className="text-[#405DE6] hover:text-[#354fbc] disabled:opacity-30 disabled:hover:text-[#405DE6] transition-colors ml-2 p-1 focus:outline-none cursor-pointer"
          >
            <Send size={15} />
          </button>
        </form>
      </div>
    </div>
  );
}
