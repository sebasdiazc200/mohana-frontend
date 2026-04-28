import React, { useState } from "react";

function App() {

  // Estado productos
  const [productos,setProductos]=useState([
    "Café",
    "Capuccino",
    "Latte"
  ]);

  const [nuevo,setNuevo]=useState("");

  // Agregar producto
  const agregarProducto=()=>{
    if(nuevo!==""){
      setProductos([...productos,nuevo]);
      setNuevo("");
    }
  };

  // Eliminar producto
  const eliminarProducto=(index)=>{
    setProductos(
      productos.filter(
        (item,i)=> i!==index
      )
    );
  };

return (
<div style={{padding:"30px"}}>

<h1>Mohana Coffee</h1>

<h2>Gestión de Productos</h2>

<input
value={nuevo}
onChange={(e)=>setNuevo(e.target.value)}
placeholder="Nuevo producto"
/>

<button onClick={agregarProducto}>
Agregar
</button>

<ul>

{productos.map((producto,index)=>(

<li key={index}>
{producto}

<button
onClick={()=>eliminarProducto(index)}
>
Eliminar
</button>

</li>

))}

</ul>

</div>
);

}

export default App;