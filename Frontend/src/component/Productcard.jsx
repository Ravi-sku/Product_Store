import { DeleteIcon, EditIcon } from '@chakra-ui/icons'
import { Box, Button, Heading, HStack, IconButton, Image, Input, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Text, useDisclosure, VStack } from '@chakra-ui/react'
import { useProductstore } from '../store/product'
import { useToast } from '@chakra-ui/react'
import { useState } from 'react'


const Productcard = ({product}) => {
    const {deleteproduct ,updateProduct}=useProductstore()
    const toast =useToast()
    const { isOpen, onOpen, onClose } = useDisclosure()
    const [updatedProduct,setupdatedProduct]=useState(product)
    console.log("PRODUCTION PRODUCTCARD:", product);
    
    
    const handledeleteproduct=async(pid)=>{
        const {success,message}=await deleteproduct(pid)
        if(!success){
        toast({
            title:"Error",
            description:message,
            status:'error',
            duration:3000,
            isClosable:true
        })
        }
        else{
            toast({
            title:"Success",
            description:message,
            status:'success',
            duration:3000,
            isClosable:true
            })
        }
    }
     
    const handleUpdateProduct= async (pid,updatedProduct)=>{
       const {success,message}= await updateProduct(pid,updatedProduct)
       if(!success){
                toast({
            title:"Error",
            description:message,
            status:"error",
            duration:3000,
            isClosable:true
        })}
        else{
            toast({
            title:"Success",
            description:message,
            status:'success',
            duration:3000,
            isClosable:true
            })
        }
        onClose()
    }

  return (
    <Box
    shadow={"lg"}
    rounded={"lg"}
    overflow={"hidden"}
    transition={"all 0.3s"}
    _hover={{transform:"translateY(-5px)",shadow:"xl"}}
    >
        <Image src={product.image} alt={product.name} h={48} w={"full"} objectFit={"cover"} />
        <Box p={4}>
            <Heading as={"h3"} size={"md"} mb={2}>{product.name}</Heading>
            <Text fontWeight={"bold"} fontSize={"xl"} color={"textcolor"} mb={4}>${product.price}</Text>
            <HStack spacing={2}>
                <IconButton icon={<EditIcon />} colorScheme='blue' onClick={()=>{
                    console.log("Clicked Product:", product);
                    setupdatedProduct({...product})
                    onOpen()}}/>
                <IconButton icon={<DeleteIcon />} colorScheme='red' onClick={()=>handledeleteproduct(product._id)}/>
            </HStack>
        </Box>
        <Modal isOpen={isOpen} onClose={onClose}>
            <ModalOverlay/>
            <ModalContent>
                <ModalHeader>Update Product</ModalHeader>
                <ModalCloseButton/>
                <ModalBody>
                    <VStack spacing={4}>
                        <Input placeholder='Product name'
                        name='name'
                        value={updatedProduct.name}
                       onChange={(e)=>{setupdatedProduct({...updatedProduct,name:e.target.value})}}
                        />
                        <Input placeholder='Price'
                        name='number'
                        value={updatedProduct.price}
                    onChange={(e)=>{setupdatedProduct({...updatedProduct,price:e.target.value})}}
                        />
                        <Input placeholder='Image Url'
                        name='image'
                        value={updatedProduct.image}
                       onChange={(e)=>{setupdatedProduct({...updatedProduct,image:e.target.value})}}
                        />
                    </VStack>
                </ModalBody>
                <ModalFooter>
                    <Button colorScheme='blue' mr={3} onClick={()=>handleUpdateProduct(product._id,updatedProduct)} >
                        Update
                    </Button>
                    <Button variant={'ghost'} onClick={onClose}>
                        Cancel
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    </Box>
  )
}

export default Productcard
