import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./productSlice";
import { fetchUsers } from "./usersSlice";

import { Grid, Card, CardContent, Typography, Box, Button } from "@mui/material";
import { addtoCart, removeFromCart } from "./cartSlice";

const ProductusersRedux = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

  const products = useSelector((state) => state.products.products);

  const cart = useSelector((state) => state.cart.cart);
  const cartItem = (id) => cart.some((item) => item.id === id);

  console.log(cart)

  return (
    <Box sx={{ padding: 3, background: "#f5f7fa", minHeight: "100vh" }}>
      <Grid container spacing={3}>
        {products?.data?.map((product) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={product.id}>
            <Card
              sx={{
                padding: 2,
                borderRadius: 4,
                boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
                transition: "0.3s ease",
                background: "linear-gradient(135deg, #ffffff, #f0f4ff)",

              }}
            >
              <CardContent>
                <img
                  src={product.image}
                  alt={product.title}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "contain",
                    borderRadius: "12px",
                    background: "#ffffff",
                    padding: "10px",
                  }}
                />

                {/* Title */}
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  sx={{
                    color: "#0d47a1",
                    mb: 1,
                    lineHeight: 1.3,
                  }}
                >
                  {product.title}
                </Typography>

                {/* Description - clamped text */}
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    height: 60,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    mb: 1,
                  }}
                >
                  {product.description}
                </Typography>

                {/* Price */}
                <Typography
                  variant="h6"
                  sx={{
                    color: "#1b5e20",
                    fontWeight: "bold",
                    mt: 2,
                  }}
                >
                  ₹ {product.price}
                </Typography>



              </CardContent>


              <Box>
                {cartItem(product.id) ? (

                  <Button variant="contained" fullWidth color="error" onClick={() => dispatch(removeFromCart(product.id))}>Remove from cart</Button>
                ) : (

                  <Button variant="contained" fullWidth onClick={() => dispatch(addtoCart(product))} >Add to cart</Button>
                )}
              </Box>

            </Card>
          </Grid>




        ))}


        
      </Grid>


      
    </Box>



  );
};

export default ProductusersRedux;
