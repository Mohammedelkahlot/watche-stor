export default function ProductDetails({ params: { id } }: { params: { id: string } }) {
  return (
    <div>
      <h1>Product ID: {id}</h1>
    </div>
  );
}