import axios from "axios";
import { useEffect, useState } from "react";

const App = () => {
  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=12`,
    );
    setUserData(response.data);
  };

  useEffect(() => {
    getData();
  }, [index]);

  let printUserData = (
    <h3 className=" text-gray-400 font-semibold text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      Loading....
    </h3>
  );

  if (userData.length > 0) {
    printUserData = userData.map((elem, idx) => {
      return (
        <div key={idx}>
          <a href={elem.url} target="_blank">
            <div className="  h-56 w-52 rounded bg-white ">
              <img
                className=" h-full  w-full rounded object-cover "
                src={elem.download_url}
              ></img>
            </div>
            <h2 className=" font-bold text-lg ">{elem.author}</h2>
          </a>
        </div>
      );
    });
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white flex flex-col">
        {/* Users Section */}
        <div className="flex-1 p-4 sm:p-6 overflow-auto">
          <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8">
            Gallery
          </h1>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {printUserData}
          </div>
        </div>

        {/* Pagination */}
        <div className="sticky bottom-0 bg-black/70 backdrop-blur-md border-t border-gray-800 py-4">
          <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-6 px-4">
            <button
              className="px-4 sm:px-6 py-2 rounded-xl bg-amber-400 text-black font-semibold text-sm sm:text-base hover:scale-105 transition"
              disabled={index === 1}
              onClick={() => {
                if (index > 1) setIndex(index - 1);
              }}
            >
              ← Prev
            </button>

            <div className="bg-gray-800 px-4 sm:px-5 py-2 rounded-xl">
              <span className="font-semibold text-sm sm:text-lg">
                Page {index}
              </span>
            </div>

            <button
              className="px-4 sm:px-6 py-2 rounded-xl bg-amber-400 text-black font-semibold text-sm sm:text-base hover:scale-105 transition"
              onClick={() => setIndex(index + 1)}
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
