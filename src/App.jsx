import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Form from './component/Form'
import Button from './component/Button'

function App() {
  const [errors,setErrors] = useState({name:"",email:"",password:""})



  return (
    <>
      <Form errors={errors} setErrors={setErrors} >
        <Button/>
        </Form>  
    </>
  )
}

export default App
