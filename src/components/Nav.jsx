import React from "react";

const Nav = ({imgIdx, setImgIdx}) => {
  return (
    <div className="w-full px-5 py-8 flex justify-center items-center gap-10">
      <button
      onClick={() => {
        if(imgIdx >1){
          setImgIdx(imgIdx - 1)
        }
      }}
      className="px-5 py-2 bg-amber-300 text-black rounded-xl hover:scale-110 transition-all ease-in-out duration-300 font-semibold border border-zinc-500"
      >Prev</button>
      <h3>Page {imgIdx}</h3>
      <button
      onClick={() => setImgIdx(imgIdx + 1)}
      className="px-5 py-2 bg-amber-300 text-black rounded-xl hover:scale-110 transition-all ease-in-out duration-300 font-semibold border border-zinc-500"
      >Next</button>
    </div>
  );
};

export default Nav;
