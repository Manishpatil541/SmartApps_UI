// import { Button, TextareaAutosize } from '@mui/material';
// import React, { useState } from 'react';

// function Comment(props) {

//     const[value,setValue]=useState()
//     const[item,setItem]=useState([])
//     const[visible,setVisible]=useState(false)
//     const handle = ()=>{
//         setItem([...item,value])
//         setVisible(true)
//     }
//     return (
//         <div>
//             <TextareaAutosize value={value} onChange={(e)=>setValue(e.target.value)}/>
//             <Button  variant="contained"onClick={handle}>add</Button>

//            {visible&& item.map((d)=>{
//             return <div>{d}</div>
//            })}
//         </div>
//     );
// }

// export default Comment;
import React from "react";
import stlyes from "./Employee.module.css"
import imgs from '../../assets/7.JPG'
import imgs1 from '../../assets/8.JPG'
import people from './data'

const delay = 1500;

export default function Slideshow() {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    setTimeout(
      () =>
        setIndex((prevIndex) =>
          prevIndex === people.length - 1 ? 0 : prevIndex + 1
        ),
      delay
    );

    return () => {};
  }, [index]);

  return (
    <div className="slideshow">
      <div
        className="slideshowSlider"
        style={{ transform: `translate3d(${-index * 100}%, 0, 0)` }}
      >
        {people.map((backgroundColor, index) => (
          <div
            className="slide"
            key={index}
            // style={{ backgroundColor }}
          ><img src={backgroundColor.image} width='400px' height='400px'/></div>
        ))}
      </div>

      <div className="slideshowDots">
        {people.map((_, idx) => (
          <div
            key={idx}
            className={`slideshowDot${index === idx ? " active" : ""}`}
            onClick={() => {
              setIndex(idx);
            }}
          ></div>
        ))}
      </div>
    </div>
  );
}