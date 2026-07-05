// Simple API route that returns demo products
export default function handler(req, res) {
  const products = [
    { id: '1', title: 'هدية أنيقة', price: 99, description: 'وصف المنتج الأول' },
    { id: '2', title: 'إكسسوار جميل', price: 49, description: 'وصف المنتج الثاني' }
  ]

  const { id } = req.query
  if (id) {
    const p = products.find(x => x.id === id)
    if (!p) return res.status(404).json({ error: 'Not found' })
    return res.json(p)
  }

  res.json(products)
}
