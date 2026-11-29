import { Box, Button, Container, Heading, Input, useColorModeValue, VStack,useToast } from '@chakra-ui/react'
import React, { useState } from 'react'
import { useProductstore } from '../store/product'

const Createpage = () => {

    const [newProduct,setnewProduct]=useState(
        {
            name:"",
            price:null,
            image:""
        }
    )
    const toast=useToast()

    const {createProduct}=useProductstore()
    const handleAddProduct=async()=>{
        const {success,message}=await createProduct(newProduct)
        if(!success){
            toast({
                title:"Error",
                description:message,
                status:"error",
                isClosable:true
            })
        }
        else{
            toast({
                title:"Success",
                description:message,
                status:"success",
                isClosable:true
            })
        }
    }
  return <Container maxW={"container.sm"}>
    <VStack spacing={8}>

        <Heading as={"h1"} size={"2xl"} textAlign={"center"} mb={8}>
            Creating New Product
        </Heading>
        <Box w={"full"} bg={useColorModeValue("white","grey.800")} p={6} rounded={"lg"} shadow={"md"}>
            <VStack spacing={4}>
                <Input 
                
                placeholder='product name'
                name='name'
                value={newProduct.name}
                onChange={(e)=>setnewProduct({...newProduct,name:e.target.value})}
                
                />

                <Input
                
                placeholder='price'
                name='price'
                type='number'
                value={newProduct.price}
                onChange={(e)=>setnewProduct({...newProduct,price:e.target.value})}
               
                />

                <Input
                placeholder='imageurl'
                name='image'
                value={newProduct.image}
                onChange={(e)=>setnewProduct({...newProduct,image:e.target.value})}
                />
                <Button colorScheme='blue' onClick={handleAddProduct} w={'full'}>
                    Add Product
                </Button>

                
            </VStack>
        </Box>
    </VStack>
  </Container>
}

export default Createpage
