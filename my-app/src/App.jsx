import { useState } from 'react'
import User from './User'
import Api from './Api'

function App() {

return(

  <div>
    <h1>Props</h1>
    <User data={{name:"Asadraza",age:"20",email:"asraza311@gmail.com"}}/>
     <Api/>
  </div>
 
)
}

      export default App
