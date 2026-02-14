import {Data} from '../data/MostCals'
import AddToCart from '../common/AddToCart'
const BestSeller = () => {
  return (
    <>
        <div className=' bg-gray-800'>
            <h2 className='text-center text-3xl font-bold text-gray-200 py-5 my-10'>Best Seller</h2>
            <div className= 'max-w-[80%] m-auto grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 max-md:py-3 gap-5 py-10 '>
                {Data.products.map((pro)=>
                    <div key={pro.id} className=' border border-gray-300 bg-gray-50 rounded-2xl'>
                        <img src={pro.image} alt={pro.name} className='w-full'/>
                        <div className='flex items-center justify-between '>
                            <p className='text-lg font-semibold px-3'>{pro.name}</p>
                            <p className='text-lg font-semibold px-3'>{pro.price}</p>

                        </div>
                        <p className='text-gray-600 text-sm py-2 px-3'>{pro.pra}</p>
                        <AddToCart />
                    </div>
                )}
            </div>
        </div>
    </>
  )
}

export default BestSeller