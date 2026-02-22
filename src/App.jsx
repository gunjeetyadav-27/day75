import React, { useState } from 'react'
import Card from '../components/Card'

const App = () => {


  const [name, setname] = useState('')
  const [url, seturl] = useState('')
  const [role, setrole] = useState('')
  const [description, setdescription] = useState('')

  const localdata = JSON.parse(localStorage.getItem('all-users')) || []
  // localStorage.clear()
  const [user, setuser] = useState(localdata)



  function formSubmit(e) {
    e.preventDefault();
    const newUser = [...user]
    newUser.push({ name, url, role, description });
    localStorage.setItem('all-users', JSON.stringify(newUser))
    setuser(newUser)
    setname('')
    setrole('')
    setdescription('')
    seturl('')


  }

  function deleteHandler(index) {
    const olduser = [...user]
    olduser.splice(index, 1)
    setuser(olduser)
    localStorage.setItem('all-users', JSON.stringify(olduser))


  }

  return (
    <div>
      <form onSubmit={(e) => {
        formSubmit(e);
      }}>
        <input onChange={(e) => {
          setname(e.target.value)
        }} required
          value={name}
          type="text" placeholder='enter name' />
        <input
          onChange={(e) => {
            setrole(e.target.value)
          }} required
          value={role}
          type="text" placeholder='enter role' />
        <input
          onChange={(e) => {
            setdescription(e.target.value)
          }} required
          value={description}
          type="text" placeholder='enter desciption' />
        <input
          onChange={(e) => {
            seturl(e.target.value)
          }} required
          value={url}
          type="text" placeholder='Image url' />
        <button>Create User</button>
      </form>


      <div className='cards'>
        {user.map(function (value, index) {

          return <Card key={index} index={index} name={value.name} role={value.role} description={value.description} url={value.url} deleteHandler={deleteHandler} />

        })}
      </div>


    </div>
  )
}

export default App
