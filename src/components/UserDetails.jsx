import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { getJwtToken } from '../utils/auth';
import Header from './Header';
import FailureView from './FailureView';
import Profile from './Profile';
import { Loader } from '../App';

export default function UserDetails() {
  const { id } = useParams();
  const [profileData, setProfileData] = useState(null);
  const [apiStatus, setApiStatus] = useState('INITIAL');

  const fetchUserDetails = useCallback(async () => {
    if (!id) return;
    setApiStatus('IN_PROGRESS');
    const token = getJwtToken();
    const url = `https://apis.ccbp.in/insta-share/users/${id}`;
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
        const p = data.user_details;
        const formattedData = {
          id: p.id,
          userId: p.user_id,
          userName: p.user_name,
          profilePic: p.profile_pic,
          followersCount: p.followers_count,
          followingCount: p.following_count,
          userBio: p.user_bio,
          postsCount: p.posts_count || (p.posts ? p.posts.length : 0),
          posts: (p.posts || []).map((each) => ({
            id: each.id,
            image: each.image,
          })),
          stories: (p.stories || []).map((each) => ({
            id: each.id,
            image: each.image,
          })),
        };
        setProfileData(formattedData);
        setApiStatus('SUCCESS');
      } else {
        setApiStatus('FAILURE');
      }
    } catch {
      setApiStatus('FAILURE');
    }
  }, [id]);

  useEffect(() => {
    fetchUserDetails();
  }, [fetchUserDetails]);

  const renderLoadingView = () => (
    <div className="flex justify-center items-center py-24" id="user-details-loader">
      <div className="loader-container" data-testid="loader">
        <Loader color="gold" size={15} />
      </div>
    </div>
  );

  const renderFailureView = () => <FailureView onRetry={fetchUserDetails} />;

  const renderSuccessView = () => {
    if (!profileData) return null;
    return <Profile profileData={profileData} type="user" />;
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col w-full" id="user-details-view-root">
      <Header />
      <main className="flex-1 w-full" id="user-details-main">
        {apiStatus === 'IN_PROGRESS' && renderLoadingView()}
        {apiStatus === 'FAILURE' && renderFailureView()}
        {apiStatus === 'SUCCESS' && renderSuccessView()}
      </main>
    </div>
  );
}
