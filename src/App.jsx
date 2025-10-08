import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Cards from './components/Cards';
import Filter from './components/Filter';
import Spinner from './components/Spinner';
import { apiUrl, filterData } from "./data";
import { toast } from 'react-toastify';

const App = () => {

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const[catagory, setCatagory] = useState(filterData[0].title);
  useEffect(() => {
    const fetchData = async () => {

      setLoading(true);
      try {
        const res = await fetch(apiUrl);
        const output = await res.json();
        // save data in to a variable
        setCourses(output.data);
  
      }
       catch (error) {
        toast.error("Something went wrong");
      }
      setLoading(false);
    };


    fetchData();
  }, []);
  console.log(courses);


  return (
    <>
      <div className='min-h-screen flex flex-col' >
        <Navbar/>

    <div className="bg-gray-700 flex-grow">
         <Filter
           filterData={filterData}
            catagory={catagory}
            setCatagory={setCatagory}
        />
        <div className="w-11/12 max-w-[1200px] mx-auto flex flex-wrap justify-center min-h-[50vh]">
            {/* <Cards  courses={courses}/> */}
{
          loading ? (<Spinner/>):(<Cards courses={courses} catagory={catagory} />)
        }
        </div>

    </div>
        
        

        
      </div>
    </>
  )
};

export default App;
