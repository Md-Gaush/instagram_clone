import React from "react";
import Posts from "./Posts";

const Feed = () => {
  return (
    <div
      className="
        flex-1 
        my-8 
        flex 
        flex-col 
        items-center

        /* Desktop layout */
        lg:pl-[20%]

        /* Tablet layout */
        md:pl-[10%]

        /* Mobile layout */
        pl-0
      "
    >
      <Posts />
    </div>
  );
};

export default Feed;
