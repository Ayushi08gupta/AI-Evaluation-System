import React,{useState} from "react";

import NotebookPage from "./NotebookPage";

import "../styles/notebook.css";

export default function NotebookEditor(){


const [page,setPage]=useState(1);



return(

<div className="notebook-container">


<h2>
Page {page}
</h2>



<NotebookPage/>



<div className="page-buttons">


<button

onClick={()=>setPage(page-1)}

disabled={page===1}

>

Previous

</button>



<button

onClick={()=>setPage(page+1)}

>

Next

</button>


</div>



</div>

)

}