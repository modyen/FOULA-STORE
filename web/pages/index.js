import Link from 'next/link'

export default function Home({ products }) {
  return (
    <div className="container">
      <header>
        <h1>فولة ستور — FOULA-STORE</h1>
      </header>
      <main>
        <h2>المنتجات</h2>
        <ul>
          {products.map(p => (
            <li key={p.id}>
              <Link href={`/product/${p.id}`}><a>{p.title} — {p.price} SAR</a></Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}

export async function getServerSideProps() {
  // يستدعي الـ API الداخلي لعرض بيانات تجريبية
  const res = await fetch('http://localhost:3000/api/products')
  const products = await res.json()
  return { props: { products } }
}
