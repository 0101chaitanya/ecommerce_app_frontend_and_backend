
import React from 'react'
import { useState, useRef } from 'react'
import axios from '../../services/axiosInstance.js'

export default function AddProducts() {
  const [product, setProduct] = useState({
    name: "", description: "", price: "", category: "", stock: ""
  })

  const [loading, setLoading] = useState(false)
  const [images, setImages] = useState([])
  const fileInputRef = useRef(null)

  function handleChange(e) {

    setProduct((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }))

  }

  function handleImageChange(e) {
    console.log(e.target.value)

    setImages(Array.from(e.target.files))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const formData = new FormData()
    formData.append('name', product.name)
    formData.append("description", product.description)
    formData.append('price', Number(product.price))
    formData.append('stock', Number(product.stock))
    formData.append('category', product.category)

    // upload each images
    for (let i = 0; i < images.length; i++) {
      formData.append('images', images[i])
    }
    console.log(formData.get('images'))

    console.log(images, Array.isArray(images))

    setLoading(true)
      axios.post('/product/add-product', formData,
        // image: Array.from(images)
       {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      })
        .then(res => {
          alert(res.data.message)
          e.target.reset();
          setProduct(prev =>({
            name: "", description: "", price: "", category: "", stock: ""
          }))
          setLoading(false)
          setImages([])
          if (fileInputRef.current) {
            fileInputRef.current.value = '';
          }
          console.log(product)

        })
        .catch(err => console.log('error in add-product route',err))

      console.log(product)

        
    
    
    

  }

  return (
    <div className='container mt-3'>
      <div className="row">
        <form className="col-12 col-md-6" onSubmit={handleSubmit}>

          <div className="mb-3">
            <h2>Add Products</h2>
          </div>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name</label>
            <input type="text" id='name'  required={true} name='name' className='form-control' onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label htmlFor="description" className="form-label">Description</label>
            <input type="text" id='description' name='description' required ={true} className='form-control' onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label htmlFor="price" className="form-label">Price</label>
            <input type="text" id='price' name='price' required={true} className='form-control' onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label htmlFor="category" className="form-label">Category</label>
            <input type="text" id='category' name='category' required={true}
            className='form-control' onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label htmlFor="stock" className="form-label">Stock</label>
            <input type="text" id='stock' name='stock' required={true} className='form-control' onChange={handleChange} />
          </div>

          <div className="mb-3">
            <label htmlFor="files" className="form-label">Upload Images</label>
            <input type="file" multiple id='files' required={true} className="form-control" accept='image/*' onChange={handleImageChange} ref={fileInputRef} />
          </div>

          <button className='btn btn-warning'>{loading ? "Uploading products" : "Add Products"}</button>
        </form>
      </div>

    </div>
  )
}
