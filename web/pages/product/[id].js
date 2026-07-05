export default function Product({ product }) {
  if (!product) return <div>المُنتج غير موجود</div>
  return (
    <div>
      <h1>{product.title}</h1>
      <p>Price: {product.price} SAR</p>
      <p>{product.description}</p>
    </div>
  )
}

export async function getServerSideProps(ctx) {
  const { id } = ctx.params
  const res = await fetch(`http://localhost:3000/api/products/${id}`)
  if (res.status === 404) return { notFound: true }
  const product = await res.json()
  return { props: { product } }
}
