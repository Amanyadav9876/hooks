import React ,{useState} from 'react';

const App = () => {
  const [count,setcount]=useState(0);
  return (
    <div className=' flex flex-col items-center justify-center min-height-screen'>
        <h1 className='text-2xl font-bold mb-4'>react counter app</h1>
        <h2 className='text-xl mb-4'>counter:{count}</h2>
        <div className='space-x-4 mt-4'>
            <button
                className='bg-blue-300 rounded hover:bg-blue-700 text-white font-bold'
                onClick={()=>setcount(count+1)}> increament</button>
            <button
                className='bg-red-300 rounded hover:bg-red-700 text-white font-bold'
                onClick={()=>setcount(count-1)}>decreament</button>
            <button
                className='bg-green-300 rounded hover:bg-green-700 text-white font-bold'
                 onClick={()=>setcount(0)}>reset</button>

        </div>
      
    </div>
  );
};

export default App
