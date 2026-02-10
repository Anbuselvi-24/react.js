import React from "react";
function FruitList(){
    let fruits = ['Apple', 'Banana', 'Grapes']
    return(
        <div className="FruitList">
<ul style={{listStyle:"none"}}>
  {fruits.map((FruitList,index)=>(
    <li key={index}>{index}{FruitList}</li>
  ))}  
</ul>
    </div>
        )
}
export default FruitList;
        