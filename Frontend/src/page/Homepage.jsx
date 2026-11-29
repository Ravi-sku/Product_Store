import { Container,VStack, Text ,Link, SimpleGrid, Button} from "@chakra-ui/react"
import { useProductstore } from "../store/product"
import { useEffect } from "react"
import Productcard from "../component/Productcard"

const Homepage = () => {
  const {fetchproducts,products}=useProductstore()
  
  useEffect(()=>{
    fetchproducts()
  },[fetchproducts])
  return (
    
    <Container maxW='container.xl' py={12}>
      <VStack spacing={8}>
        <Text fontSize={"30"}
        fontWeight={"bold"}
        bgGradient={"linear(to-r,cyan.400,blue.500"}
        bgClip={"text"}
        textAlign={"center"}
        color={"white"}>
          Current Product
        </Text>

        {products.length ===0 ? 

        <Text fontSize={"xl"}
        textAlign={"center"}
        fontWeight={"bold"}
        color={"gray.500"}>
          No Products found 😔 {" "}
          <Link  href="/create">
          <Text as={"span"} color={"blue.500"} _hover={{textDecoration:"underline"}}>
            Create a Product

          </Text>
          </Link>
        </Text> :

        <SimpleGrid columns={{
          base:1,
          md:2,
          lg:3
        }}
        spacing={10}
        w={"full"}
        >
          {products.map((product)=>{
            return (
              <Productcard key={product._id} product={product}/>
            )
          })}
        </SimpleGrid>}

      
      </VStack>

    </Container>
  )
}

export default Homepage
