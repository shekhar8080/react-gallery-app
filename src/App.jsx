import React, { useEffect, useState } from 'react'
import axios from "axios";
import Card from './components/Card';
const App = () => {

  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
    setUserData(response.data);
  }

  useEffect(() => {
    getData()
  }, [index])

  let printUserData = <h2 className='absolute text-3xl text-gray-400 font-extrabold top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading...</h2> ;

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return <div key={idx}>
        <Card elem={elem} />
      </div>
    })
  }

  return (
    <div className='p-4 px-10 h-screen overflow-auto bg-blue-200'>
      <div className='flex flex-wrap gap-5 h-[90%]'>
        {printUserData}
      </div>

       {/* for button */}
      <div className='flex items-center justify-center gap-8 mt-3'>
        <button 
        style={{opacity:index==1?0.5:1}} className='bg-amber-600 px-5 cursor-pointer py-2 rounded active:scale-95 active:opacity-70 active:bg-blue-400 '
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1)
              setUserData([])
            }
          }}>Prev</button>
          <h4 className='font-semibold'>Page {index}</h4>
        <button className='bg-amber-600 px-5 cursor-pointer py-2 rounded active:scale-95 active:opacity-70 active:bg-blue-400 '
          onClick={() => {
            setIndex(index + 1)
            setUserData([])
          }}>Next</button>
      </div>
    </div>
  )
}

export default App
