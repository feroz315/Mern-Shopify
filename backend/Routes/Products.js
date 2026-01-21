const express = require("express");

const { fetchAllProducts,createProduct,fetchProductById,updateProduct } = require("../Controllers/Product.js");
const { UserSignup, UserSignin, UserLogOut,check_auth_middleware } = require("../Controllers/Auth.js");



const routes = express.Router();

// products is already added in base path

routes.post("/createproduct", createProduct)
      .get("/products", fetchAllProducts)
      .get("/product/:id", fetchProductById)
      .patch("/product/:id", updateProduct, check_auth_middleware )


// UserAuth route path

routes.post("/userRegister", UserSignup)
      .post("/userlogin", UserSignin)
      .get("/userlogout", UserLogOut, check_auth_middleware )



module.exports = routes;

