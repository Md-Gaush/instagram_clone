import React from "react";
import Post from "./Post";
import { useSelector } from "react-redux";

const Posts = () => {
  const { posts } = useSelector((store) => store.post);

  return (
    <div className="w-full max-w-2xl mx-auto px-2 sm:px-0">

      {/* No Posts */}
      {posts?.length === 0 && (
        <div className="text-center py-10 text-gray-500">
          No posts available
        </div>
      )}

      {/* Posts List */}
      <div className="flex flex-col gap-8">
        {posts?.map((post) => (
          <Post key={post._id} post={post} />
        ))}
      </div>

    </div>
  );
};

export default Posts;
