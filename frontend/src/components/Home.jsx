import React from 'react';
import Feed from './Feed';
import RightSidebar from './RightSidebar';
import { UseGetPosts } from '@/hooks/UseGetPosts';
import { useGetSuggestedUser } from '@/hooks/useGetSuggestedUser';

const Home = () => {
  UseGetPosts();
  useGetSuggestedUser();

  return (
    <div
      className="
        flex 
        w-full 
        justify-center 

        /* Stack vertically on mobile */
        flex-col 

        /* Row layout on md+ */
        md:flex-row
      "
    >
      {/* FEED */}
      <div className="w-full md:w-[70%] lg:w-[65%]">
        <Feed />
      </div>

      {/* RIGHT SIDEBAR (hidden on small screens) */}
      <div
        className="
          hidden 
          md:block 
          md:w-[30%] 
          lg:w-[25%]
        "
      >
        <RightSidebar />
      </div>
    </div>
  );
};

export default Home;
