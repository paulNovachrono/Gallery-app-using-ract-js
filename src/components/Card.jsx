const Card = ({ elem }) => {
  return (
    <div className="bg-zinc-900/40 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg hover:scale-[1.02] transition-all duration-300 cursor-pointer border border-zinc-700/50">
      
      <img
        src={elem.download_url}
        alt="img"
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h2 className="font-semibold text-lg truncate">{elem.author}</h2>
        <p className="text-zinc-400 text-sm mt-1">ID: {elem.id}</p>
      </div>

    </div>
  );
};


export default Card;
