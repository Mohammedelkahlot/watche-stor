import Link from "next/link";

const Products =()=>{
    const products = [
  { id: 1, name: "Laptop" },
  { id: 2, name: "Phone" },
];
    return(
        <>
        <div className="min-h-screen flex items-center justify-center flex-col gap-5">
            <div className="space-y-3 max-w-xl">
                <h2 className="text-4xl font-semibold">Products Page</h2>
                <p className="text-gray-400">Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque ab maxime tenetur, porro ipsa consequuntur ut, totam fugiat minus, atque voluptate quae aliquid sit dolore repellat unde. Et, nemo magni?</p>
            </div>
            <div>
               <h1>Products</h1>
            <div>
            {products.map((p) => (
                <Link key={p.id} href={`/products/${p.id}`}>
                {p.name}
                </Link>
            ))}
            </div> 
            </div>
            
        </div>
    </>
    )
}
export default Products ;