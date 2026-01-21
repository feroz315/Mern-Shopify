const Product = require("../Modals/Product.js");
const ProductItems = require("../Products.js");



//create all products

const createProduct = async( req,res ) => {
    const createProducts = new Product(req.body);
    try {
        const Items = await createProducts.save()
        res.status(200).json(Items);              
    } catch (error) {
        res.status(400).json(error);
        
    }
};  

//get all products 

const fetchAllProducts = async( req,res ) => {    
    const getproduct = await Product.find({});
    console.log("All Products");
    res.send(getproduct);   
}

const fetchProductById = async(req,res) => {
    const { id } = req.params;
    try {
    const singledata = await Product.findById({ _id: id })
    res.status(200).json(singledata);
        
 } catch (error) {
    res.status(400).json({ error: error.message });

           
 }
    
};

//fetch product by Id

// const fetchProductById = async( req,res ) => {
//  try {
//     const { id } = req.params;
//     if(!maogoose.isValidObjectId(id)){
//         res.status(400).json({ error: messgae.error })
//     }
//     const product = await Product.findById(id);
//     if(!product){
//         res.status(400).json({ error: error.message });
//     }
//     res.status(200).json(product);    
//  } catch (error) {
//     res.status(400).json({ error: error.message });   
//  }
      
// };


// const fetchProductById = async(req,res) => {
//     try {
//         const { id } = req.params;
//         const singleProduct = await Product.findById(id);
//         console.log(" single product! ")
//         res.status(200).json(singleProduct)
//     } catch (error) {
//         res.status(400).json({ error: error.message });
//     }
// };



// export const getProductById = async (req, res, next) => {
//     try {
//       const { id } = req.params;
//       if (!mongoose.isValidObjectId(id)) {
//         return next(createError(400, "Invalid product ID"));
//       }
//       const product = await Products.findById(id);
//       if (!product) {
//         return next(createError(404, "Product not found"));
//       }
//       return res.status(200).json(product);
//     } catch (err) {
//       return next(error);
//     }
//   };

//update product by Id

const updateProduct = async(req,res) => {
    const { id } = req.params;
    try {
        const product = await Product.findByIdAndUpdate(id, req.body, {new:true});
        res.status(200).json(product);
    } catch (error) {
        res.status(400).json(error);
    }
};




module.exports = {
    fetchAllProducts,
    createProduct,
    fetchProductById,
    updateProduct
};

  
    // // Find the task in the sample data based on the ID
    // const find_todo = todos_data.find((elem) => {
    //   return elem.id == id;
    // });
  
    // // Return the found task as JSON
    // return res.json({ data: find_todo });
  



