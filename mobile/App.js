import React, { useEffect, useState } from 'react'
import { Text, View, FlatList, TouchableOpacity } from 'react-native'
import axios from 'axios'

export default function App() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    axios.get('http://localhost:3000/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.log(err))
  }, [])

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 10 }}>فولة ستور</Text>
      <FlatList
        data={products}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={{ padding: 10, borderBottomWidth: 1 }}>
            <Text>{item.title} — {item.price} SAR</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  )
}
