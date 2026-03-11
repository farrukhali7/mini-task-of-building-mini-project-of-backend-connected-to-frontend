import { useEffect, useState } from "react";

interface Products{
    id:number,
    name:string,
    price:number,
    image: string
}

const PrintingProducts =() =>{
    const [items , setItems] = useState<Products[]>([]);

    useEffect(()=>{
        const fetchProducts = async()=>{
            const res = await fetch("http://localhost:5000/products")
            const data:Products[] = await res.json();       //brought the data from the server and using json converted and put into data variable that also follows interface Products
            setItems(data);
        }
        fetchProducts();
    },[])

    return (
    <div style={{ padding: "20px" }}>
      <h2>Products:</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
        {items.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "15px",
              textAlign: "center",
              backgroundColor: "#fafafa",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
            }}
          >
            <img
              src={p.image}
              alt={p.name}
              style={{ width: "100px", height: "100px", objectFit: "cover", marginBottom: "10px" }}
            />
            <h3 style={{ margin: "10px 0" }}>{p.name}</h3>
            <p style={{ fontWeight: "bold", color: "#27ae60" }}>${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );

}

export default PrintingProducts