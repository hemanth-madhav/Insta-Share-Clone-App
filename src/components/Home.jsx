import Header from './Header';
import UserStories from './UserStories';
import PostsList from './PostsList';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col w-full" id="home-view-root">
      <Header />
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-6" id="home-main-section">
        {/* User Stories Slider */}
        <UserStories />

        {/* Posts Feed / Search Results */}
        <PostsList />
      </main>
    </div>
  );
}
