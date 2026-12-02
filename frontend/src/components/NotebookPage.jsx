import React, { useState, useEffect } from "react";

import {
  Stage,
  Layer,
  Line
} from "react-konva";


export default function NotebookPage({

  onChange,
  tool,
  initialPages

}) {


const [pages,setPages] = useState(
  initialPages && initialPages.length
    ? initialPages
    : [
        {
          page:1,
          strokes:[]
        }
      ]
);



const [currentPage,setCurrentPage] = useState(1);


const [brushSize,setBrushSize] = useState(3);


const [drawing,setDrawing] = useState(false);


const [history,setHistory] = useState([]);




const activePage =
pages.find(
item=>item.page===currentPage
) || pages[0];







const savePages=(updated)=>{

setPages(updated);

if(onChange){

onChange(updated);

}

};








const updateCurrentPage=(strokes)=>{


const updated = pages.map(page=>{


if(page.page===currentPage){

return{

...page,

strokes

};

}


return page;


});


savePages(updated);


};









// ADD PAGE

const addPage=()=>{


const newPage={

page:pages.length+1,

strokes:[]

};



const updated=[

...pages,

newPage

];



setPages(updated);


setCurrentPage(newPage.page);


};






// PREVIOUS PAGE

const previousPage=()=>{


if(currentPage>1){

setCurrentPage(prev=>prev-1);

}


};







// NEXT PAGE

const nextPage=()=>{


if(currentPage<pages.length){

setCurrentPage(prev=>prev+1);

}


};









// START DRAWING

const startDrawing=(e)=>{


const stage =
e.target.getStage();


const pos =
stage.getPointerPosition();




if(tool==="eraser"){

setDrawing(true);

eraseStroke(e);

return;

}




const newStroke={


id:Date.now(),

color:"black",

size:brushSize,


points:[

pos.x,

pos.y

]


};





setHistory(prev=>[

...prev,

{

page:currentPage,

strokes:activePage.strokes

}

]);




updateCurrentPage([

...activePage.strokes,

newStroke

]);



setDrawing(true);


};









// DRAW

const draw=(e)=>{


if(!drawing)

return;




if(tool==="eraser"){

eraseStroke(e);

return;

}




const stage =
e.target.getStage();


const pos =
stage.getPointerPosition();




const updated =
activePage.strokes.map(
(stroke,index)=>{


if(
index===activePage.strokes.length-1
){


return{

...stroke,

points:[

...stroke.points,

pos.x,

pos.y

]

};


}



return stroke;


});




updateCurrentPage(updated);


};







const stopDrawing=()=>{

setDrawing(false);

};









// ERASER

const eraseStroke=(e)=>{


const pos =
e.target
.getStage()
.getPointerPosition();



const updated =

activePage.strokes.filter(
stroke=>{


let minDistance=Infinity;



for(
let i=0;
i<stroke.points.length;
i+=2
){


const dx =
stroke.points[i]-pos.x;


const dy =
stroke.points[i+1]-pos.y;



const distance =
Math.sqrt(
dx*dx+dy*dy
);



minDistance =
Math.min(
minDistance,
distance
);


}



return minDistance>25;


});


updateCurrentPage(updated);


};









// UNDO

useEffect(()=>{


const undoHandler=()=>{


const last =
history[history.length-1];


if(!last)

return;




const updated = pages.map(page=>{


if(page.page===last.page){


return{

...page,

strokes:last.strokes

};


}


return page;


});



savePages(updated);



setHistory(prev=>

prev.slice(0,-1)

);


};





window.addEventListener(
"undo",
undoHandler
);



window.addEventListener(
"addPage",
addPage
);





return()=>{


window.removeEventListener(
"undo",
undoHandler
);



window.removeEventListener(
"addPage",
addPage
);



};



},[history,pages]);









return(


<div className="notebook-container">







{/* PAGE CONTROL */}


<div className="page-controls">


<button

disabled={currentPage===1}

onClick={previousPage}

>

◀ Prev

</button>





<span>

Page {currentPage} / {pages.length}

</span>






<button

disabled={currentPage===pages.length}

onClick={nextPage}

>

Next ▶

</button>












</div>









{/* BRUSH SIZE */}



<div className="brush-control">


<label>

Brush Thickness

</label>



<input

type="range"

min="1"

max="20"

value={brushSize}

onChange={(e)=>

setBrushSize(
Number(e.target.value)
)

}


/>



<span>

{brushSize}px

</span>


</div>



















{/* PAPER */}



<div className="paper-scroll">



<div className="paper">


<Stage


width={794}


height={1123}



onPointerDown={startDrawing}


onPointerMove={draw}


onPointerUp={stopDrawing}


onPointerLeave={stopDrawing}



>


<Layer>


{

Array.from({
length:35
}).map(
(_,index)=>(


<Line

key={index}


points={[

40,

80+(index*30),

750,

80+(index*30)

]}


stroke="#d1d5db"


strokeWidth={1}


/>


)

)

}



</Layer>









<Layer>


{

activePage.strokes.map(
stroke=>(


<Line


key={stroke.id}


points={stroke.points}


stroke={stroke.color}


strokeWidth={stroke.size}


lineCap="round"


lineJoin="round"



/>


)

)

}



</Layer>



</Stage>



</div>



</div>





</div>


)


}