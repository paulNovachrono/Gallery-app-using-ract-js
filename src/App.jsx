import React, { useEffect, useState } from "react";
import Nav from "./components/Nav";
import Card from "./components/Card";
import axios from "axios";

const App = () => {
  const [images, setImages] = useState([]);
  const [imgIdx, setImgIdx] = useState(1)
  useEffect(() => {
    getData();
  }, [imgIdx]);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${imgIdx}&limit=20`
    );
    setImages(response.data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 to-zinc-800 text-zinc-50 flex flex-col">
      
     

      {/* Content Wrapper */}
      <div className="w-full px-6 md:px-12 lg:px-20 py-10">
        
        {/* Section Title */}
        <h1 className="text-3xl md:text-5xl font-bold mb-10 text-center tracking-wide">
          Explore Beautiful Images
        </h1>

        {/* Image Grid */}
        <div className="
          grid 
          gap-8 
          sm:grid-cols-2 
          md:grid-cols-3 
          lg:grid-cols-4 
          xl:grid-cols-5
        ">
          {images.map((elem, idx) => (
            <Card key={idx} elem={elem} />
          ))}
        </div>
      </div>
       {/* Navbar */}
      <Nav imgIdx={imgIdx} setImgIdx={setImgIdx} />
    </div>
  );
};

export default App;
