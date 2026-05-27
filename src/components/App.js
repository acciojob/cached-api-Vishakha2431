import React, { useEffect, useMemo, useState } from "react";
import "./../styles/App.css";
import axios from "axios";

const App = () => {

  const [data, setData] = useState([]);
  const [loader, setLoader] = useState(false);

useEffect(()=>{
  setLoader(true)
setTimeout(()=>{
   axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((res) => {
         setData(res.data);
          setLoader(false)
      })
      .catch((err) => {
         console.log(err);
      });
     
},1000)
},[])


  const memoizedData = useMemo(() => {
    return data;
  }, [data]);

  return (
    <div>
      {/* Do not remove the main div */}

      {
        loader ? (
          <h2>Loading...</h2>
        ) : (
          memoizedData.map((item) => (
            <div key={item.id}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))
        )
      }

    </div>
  );
};

export default App;