"use client"
import React, { useEffect, useState } from 'react'
import './page.css'

const Page = () => {

  const [user, setUser] = useState({})
  const [list, setList] = useState([])
  const [edit, setEditId] = useState(null)
  const [hobby, setHobby] = useState([])
  const [error, setError] = useState({})

  const [page, setPage] = useState(1)
  const [limit] = useState(5)

  const [search, setSearch] = useState('')
  const [sortField, setSortField] = useState('')
  const [sortOrder, setSortOrder] = useState('asc')

  const firstIndex = (page - 1) * limit
  const lastIndex = firstIndex + limit

  const filteredData = list.filter((item) => {
    return (
      item.name?.toLowerCase().includes(search.toLowerCase()) ||
      item.gender?.toLowerCase().includes(search.toLowerCase()) ||
      item.city?.toLowerCase().includes(search.toLowerCase())
    )
  })

  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortField) return 0

    let valA = a[sortField]?.toLowerCase()
    let valB = b[sortField]?.toLowerCase()

    if (valA < valB) return sortOrder === 'asc' ? -1 : 1
    if (valA > valB) return sortOrder === 'asc' ? 1 : -1
    return 0
  })

  const data = sortedData.slice(firstIndex, lastIndex)
  const totalPage = Math.ceil(filteredData.length / limit)

  const handleChange = (event) => {
    let { name, value, checked } = event.target

    if (name === 'hobby') {
      let newHobby = [...hobby]
      if (checked) {
        newHobby.push(value)
      } else {
        newHobby = newHobby.filter(val => val !== value)
      }
      value = newHobby
      setHobby(newHobby)
    }

    let updatedUser = { ...user, [name]: value }
    setUser(updatedUser)
  }

  const handleDelete = (id) => {
    const del = list.filter(val => val.id !== id)
    localStorage.setItem('user', JSON.stringify(del))
    setList(del)
  }

  const handleEdit = (id) => {
    const editData = list.find(val => val.id === id)
    setUser(editData)
    setEditId(editData.id)
    setHobby(editData.hobby || [])
  }

  const validation = () => {
    let error = {}
    if (!user.name) error.name = 'Name is required'
    if (!user.email) error.email = 'Email is required'
    if (!user.password) error.password = 'Password is required'
    else if (user.password.length < 8) error.password = 'Min 8 characters'
    if (!user.phone) error.phone = 'Phone is required'
    if (!user.gender) error.gender = 'Gender is required'
    if (!user.hobby || user.hobby.length === 0) error.hobby = 'Select hobby'
    if (!user.address) error.address = 'Address is required'
    if (!user.city) error.city = 'City is required'

    setError(error)
    return Object.keys(error).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validation()) return

    let newList = []
    if (edit === null) {
      newList = [...list, { ...user, id: Date.now() }]
    } else {
      newList = list.map((val) =>
        val.id === edit ? { ...user, id: edit } : val
      )
    }

    localStorage.setItem('user', JSON.stringify(newList))
    setList(newList)
    setUser({})
    setHobby([])
    setEditId(null)
  }

  useEffect(() => {
    let data = JSON.parse(localStorage.getItem('user')) || []
    setList(data)
  }, [])

  const maleCount = list.filter(u => u.gender === 'male').length
  const femaleCount = list.filter(u => u.gender === 'female').length
  const totalCount = list.length


  return (
    <div className='container-fluid p-3'>
      <div className='row'>
        <div className="text-center mb-4">
          <h2 className="fw-bold color">User Management System</h2>
          <p className='color'>
            Manage users efficiently — add, update, search, sort and organize records with ease.
          </p>
        </div>
        <div className='col-md-3'>
          <div className='shadow p-3 bg rounded'>
            <h3 className='mb-3 color fw-bold'>Add user</h3>
            <form method='post' onSubmit={handleSubmit}>

              <input type='text' name='name' placeholder='Name'
                className='form-control mb-2'
                value={user.name || ''} onChange={handleChange} />
              <span className='text-danger'>{error.name}</span>

              <input type='email' name='email' placeholder='Email'
                className='form-control mb-2'
                value={user.email || ''} onChange={handleChange} />
              <span className='text-danger'>{error.email}</span>

              <input type='password' name='password' placeholder='Password'
                className='form-control mb-2'
                value={user.password || ''} onChange={handleChange} />
              <span className='text-danger'>{error.password}</span>

              <input type='text' name='phone' placeholder='Phone'
                className='form-control mb-2'
                value={user.phone || ''} onChange={handleChange} />
              <span className='text-danger'>{error.phone}</span>

              <div className='mb-2'>
                <label className='form-label me-3'>Gender : </label>
                <input type='radio' name='gender' value='male'
                  checked={user.gender === 'male'} onChange={handleChange} /> Male
                <input type='radio' name='gender' value='female'
                  checked={user.gender === 'female'} onChange={handleChange} className='ms-2' /> Female
                <div className='text-danger'>{error.gender}</div>
              </div>

              <div className='mb-2'>
                <label className='form-label  me-3'>Hobby : </label>

                <input type='checkbox' value='Reading' name='hobby'
                  checked={hobby.includes('Reading')} onChange={handleChange} /> Reading
                <input type='checkbox' value='Dancing' name='hobby'
                  checked={hobby.includes('Dancing')} onChange={handleChange} className='ms-2' /> Dancing
                <input type='checkbox' value='Coding' name='hobby'
                  checked={hobby.includes('Coding')} onChange={handleChange} className='ms-2' /> Coding
                <div className='text-danger'>{error.hobby}</div>
              </div>

              <textarea name='address' placeholder='Address'
                className='form-control mb-2'
                value={user.address || ''} onChange={handleChange} />
              <span className='text-danger'>{error.address}</span>

              <select name='city'
                className='form-select mb-2'
                value={user.city || ''}
                onChange={handleChange}>
                <option value='' disabled>Select City</option>
                <option value='navsari'>Navsari</option>
                <option value='surat'>Surat</option>
                <option value='mumbai'>Mumbai</option>
              </select>
              <span className='text-danger'>{error.city}</span>

              <button type='submit' className='bg-button btn text-white w-100 mt-2'>
                {edit ? 'Update' : 'Submit'}
              </button>

            </form>
          </div>
        </div>

        <div className='col-md-9'>
          <div className='shadow p-3 bg rounded'>

            <div className="row mb-4 text-center">
              <div className="col-md-4">
                <div className="p-3 users-bg text-white rounded shadow d-flex">
                  <h5>Male Users :- </h5>
                  <h5 className='ms-2'>{maleCount}</h5>
                </div>
              </div>
              <div className="col-md-4">
                <div className="p-3 users-bg text-white rounded shadow d-flex">
                  <h5>Female Users :- </h5>
                  <h5 className='ms-2'>{femaleCount}</h5>
                </div>
              </div>

              <div className="col-md-4">
                <div className="p-3 users-bg text-white rounded shadow d-flex">
                  <h5>Total Users :- </h5>
                  <h5 className='ms-2'>{totalCount}</h5>
                </div>
              </div>
            </div>

            <div className='d-flex justify-content-between mb-3'>
              <input
                type='text'
                placeholder='Search Name / Gender / City'
                className='form-control w-50'
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  setPage(1)
                }}
              />

              <select className='form-select w-25 ms-2'
                onChange={(e) => setSortField(e.target.value)}>
                <option value=''>Sort By</option>
                <option value='name'>Name</option>
                <option value='gender'>Gender</option>
                <option value='city'>City</option>
              </select>

              <button
                className='btn btn-secondary ms-2'
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}>
                {sortOrder === 'asc' ? 'Asc ↑' : 'Desc ↓'}
              </button>
            </div>

            <table className='table table-bordered table-hover'>
              <thead>
                <tr>
                  <th>Sr no.</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>City</th>
                  <th>Gender</th>
                  <th>Hobby</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {
                  data.length > 0 ? data.map((val, i) => (
                    <tr key={val.id}>
                      <td>{i + 1}</td>
                      <td>{val.name}</td>
                      <td>{val.email}</td>
                      <td>{val.phone}</td>
                      <td>{val.city}</td>
                      <td>{val.gender}</td>
                      <td>{val.hobby?.join(', ')}</td>
                      <td>
                        <button className='btn btn-danger btn-sm me-2'
                          onClick={() => handleDelete(val.id)}>Delete</button>
                        <button className='btn btn-warning btn-sm'
                          onClick={() => handleEdit(val.id)}>Edit</button>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={8} className='text-center'>404 No Data Found</td>
                    </tr>
                  )
                }
              </tbody>
            </table>

            <div className='d-flex justify-content-end'>
              <button className='btn page-btn me-2'
                disabled={page === 1}
                onClick={() => setPage(page - 1)}>Prev</button>

              {[...Array(totalPage)].map((_, i) => (
                <button key={i}
                  className={`btn me-1 ${page === i + 1 ? 'page-btn' : 'page-btn-outline'}`}
                  onClick={() => setPage(i + 1)}>
                  {i + 1}
                </button>
              ))}

              <button className='btn page-btn ms-2'
                disabled={page === totalPage}
                onClick={() => setPage(page + 1)}>Next</button>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Page