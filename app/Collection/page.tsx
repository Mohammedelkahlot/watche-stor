import { AllData } from "../data/AllData";
import AddToCart from '../common/AddToCart'
const Products = () => {
  return (
    <>
    <div className="bg-[url('/images/bg-hero.jpg')] bg-cover bg-center w-full rounded-3xl h-100 max-w-[80%] mx-auto ">

      <div className="text-center flex flex-col justify-center items-center h-120 max-w-xl m-auto text-white">
        <h2 className="text-4xl font-bold py-3">Oue Collection</h2>
        <p className="text-md text-gray-300 py-3">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea amet qui illo, consectetur provident reiciendis aliquid cum ipsam esse!</p>

      </div>
    </div>
    <div className="max-w-[80%] mx-auto my-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {AllData.products.map((product) => (
          <div className="card bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow" key={product.id}>

            <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-lg mt-4" />


            <h2 className="text-xl font-bold text-gray-800 inline-block mr-15">{product.name}</h2>
            <p className="text-gray-800 font-semibold inline-block ml-15">{product.price}</p>
            <p className="text-gray-600">{product.pra}</p>
            <div><AddToCart /></div>
          </div>
        ))}
      </div>
      </>
  );
};

export default Products;