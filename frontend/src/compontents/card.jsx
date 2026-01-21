import React from 'react';
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Button,
} from "@material-tailwind/react";



const ProductCard = (props) => {
 const { title,images,brand,description,price,id } = props;
 
 return (
    <>
    <Card className="mt-6 w-96">
    <CardHeader color="blue-gray" className="relative h-56">
      <img
        src={images}
        alt="card-image"
      />
    </CardHeader>
    <CardBody>

    <Typography variant="h5" color="blue-gray" className="mb-2">
        {brand}
      </Typography>
      
      <Typography variant="h5" color="blue-gray" className="mb-2">
        {title}
      </Typography>

      <Typography>
       {description}
      </Typography>
    
      <Typography variant="h5" color="blue-gray" className="mb-2">
        {price}
      </Typography>
    
    </CardBody>
    <CardFooter className="pt-0">
      <Button>Read More</Button>
    </CardFooter>
  </Card>

    </>
  )
}




export default ProductCard;








 
