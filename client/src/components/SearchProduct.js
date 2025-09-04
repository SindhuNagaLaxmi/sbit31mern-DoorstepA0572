import React, {useState} from 'react';
const medcs=[
    {id:"m1",name:"dolo",category:"all",agegrroup:"12-60",price:10,mfgdate:"10-july-2023",expirydate:"10-juli-2026"},
    {id:"m2",name:"chrosine",category:"kids",agegrroup:"0-12",price:20,mfgdate:"10-aug-2023",expirydate:"11-juli-2026"},
    {id:"m3",name:"vicks",category:"women",agegrroup:"15-50",price:30,mfgdate:"10-sep-2023",expirydate:"12-juli-2026"},
    {id:"m4",name:"coldact",category:"kids",agegrroup:"12-18",price:40,mfgdate:"10-oct-2023",expirydate:"13-juli-2026"},
    {id:"m5",name:"syrup",category:"all",agegrroup:"12-60",price:50,mfgdate:"10-nov-2023",expirydate:"14-juli-2026"}
]
const SearchProduct = () => {
const [Search, setSearch]=useState("");
const filteredProducts=medcs.filter((med) => med.name.toLowerCase().includes(Search.toLowerCase()));
  return (
    <div>
     <h1>SearchProduct</h1>
      
      <input type="text" value={Search} onChange={(e) => setSearch(e.target.value)}/>
      <ul>
         {filteredProducts.map((med) => (
            <li key={med.id}>
               <h3> {med.name}</h3>  
               <p><strong>category:</strong>{med.category}</p> 
               <p><strong>age:</strong>{med.agegrroup}</p>
               <p><strong>price:</strong>{med.price}</p> 
               
            </li>
         ))}
        </ul>

    </div>
  )
}



    

export default SearchProduct