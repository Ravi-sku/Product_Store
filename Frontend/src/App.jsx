import Navbar from './component/navbar'
import { Route, Routes} from 'react-router-dom'
import Homepage from './page/Homepage'
import Createpage from './page/Createpage'
import {Box, useColorModeValue} from '@chakra-ui/react'

const App = () => {
  return (

<Box minH={"100vh"} bg={useColorModeValue("red.100","gray.900")}>
<Navbar/>
<Routes>
  <Route path='/' element={<Homepage/>}/>
  <Route path='/create' element={<Createpage/>}/>
</Routes>
</Box>


  )
}

export default App
