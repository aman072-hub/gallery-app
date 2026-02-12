import axios from "axios";
import { useEffect, useState } from "react";

const App = () => {

  const [userData, setUserData] = useState([])

  const [index, setIndex] = useState(1)

const getData = async()=>
{
 
 const response= await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=12`)
  setUserData(response.data);
  
}

useEffect( ()=>
{
  getData()
},[index])

let printUserData =<h3 className=" text-gray-400 font-semibold text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">Loading....</h3>


if(userData.length>0)
{
  printUserData = userData.map( (elem,idx)=>
  {
    return <div key={idx}> 
    <a href={elem.url} target="_blank">
      <div className='  h-56 w-52 rounded bg-white '>
      <img className=" h-full  w-full rounded object-cover " src={elem.download_url}></img>
    </div>
    <h2 className=" font-bold text-lg ">{elem.author}</h2>
    </a>
    </div>
  })
}

  return (
    <>
      <div className='bg-black h-screen text-white p-4 overflow-auto flex flex-col justify-between'>
        <div className="flex flex-wrap gap-8 justify-center">
            {printUserData}
        </div>

        <div className="flex justify-center items-center p-4 gap-5">
          <button
           className=" bg-amber-400 text-black rounded px-4 py-2 font-semibold active:scale-95"
          onClick={() =>
            {
              if(index>1)
              setIndex(index-1)
            setUserData

            }
          } >Prev</button>
 
             <h4> Page {index}</h4>

          <button 
          className=" bg-amber-400 text-black rounded px-4 py-2 font-semibold active:scale-95"
          onClick={() =>
            {
              setIndex(index+1)

            }
          } >Next</button>
        </div>
      </div>

    </>
  )
}

export default App