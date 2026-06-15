import { useState, useEffect, useCallback } from 'react';
import { getJwtToken } from '../utils/auth';
import Header from './Header';
import FailureView from './FailureView';
import Profile from './Profile';
import { Loader } from '../App';

export default function MyProfile() {
  const [profileData, setProfileData] = useState(null);
  const [apiStatus, setApiStatus] = useState('INITIAL');

  const fetchMyProfile = useCallback(async () => {
    setApiStatus('IN_PROGRESS');
    const token = getJwtToken();
    const url = 'https://apis.ccbp.in/insta-share/my-profile';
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
        const p = data.profile;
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
  }, []);

  useEffect(() => {
    fetchMyProfile();
  }, [fetchMyProfile]);

  const renderLoadingView = () => (
    <div className="flex justify-center items-center py-24" id="my-profile-loader">
      <div className="loader-container" data-testid="loader">
        <Loader color="gold" size={15} />
      </div>
    </div>
  );

  const renderFailureView = () => <FailureView onRetry={fetchMyProfile} />;

  const renderSuccessView = () => {
    if (!profileData) return null;
    return <Profile profileData={profileData} type="my" />;
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col w-full" id="my-profile-view-root">
      <Header />
      <main className="flex-1 w-full" id="my-profile-main">
        {apiStatus === 'IN_PROGRESS' && renderLoadingView()}
        {apiStatus === 'FAILURE' && renderFailureView()}
        {apiStatus === 'SUCCESS' && renderSuccessView()}
      </main>
    </div>
  );
}
