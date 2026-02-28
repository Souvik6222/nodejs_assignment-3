const express = require("express");
const app = express();

app.use(express.json());

const products = [
  { id: 1, name: "Wireless Mouse", category: "Electronics", price: 799, stock: 25, rating: 4.3 },
  { id: 2, name: "Running Shoes", category: "Footwear", price: 2499, stock: 40, rating: 4.5 },
  { id: 3, name: "Laptop Stand", category: "Accessories", price: 999, stock: 30, rating: 4.2 },
  { id: 4, name: "Smart Watch", category: "Electronics", price: 4999, stock: 12, rating: 4.4 },
  { id: 5, name: "Backpack", category: "Fashion", price: 1599, stock: 50, rating: 4.1 }
];

app.get("/", (req,res)=>{
    res.send("Hi, its the Home page");
});

//1. All products
app.get("/products", (req,res)=>{
    if(!products){
        return res.status(404).json({message: "products not found"});
    }
    res.status(200).json(products);
});

//2. Product by ID
app.get("/products/id/:id", (req,res)=>{
    const prodID = Number(req.params.id);
    const product = products.find(p=> p.id === prodID);

    if(!product){
        return res.status(404).json({message:"product not found"})
    }
    res.status(200).json(product);
});

// 3. Product by category
app.get("/products/category/:categoryName", (req,res)=>{
    const reqCategory = req.params.categoryName.toLowerCase();
    const category = products.filter(p=> p.category.toLowerCase() === reqCategory);

    res.status(200).json(category);

    if(!category){
        return res.status(404).json({message: "product not found"});
    }
});


//4. POST a new product
app.post("/products", (req,res)=>{
    
    const newProd = {
        id:products.length+1,
        name: req.body.name,
        category: req.body.category,
        price: req.body.price,
        stock: req.body.stock,
        rating: req.body.rating
    };

    products.push(newProd);

    res.status(201).json({
        message: "user created successfully",
        product: newProd
    })
})


//5. PUT (replace a existing product)
app.put("/products/:id", (req,res)=>{
    const prodID = Number(req.params.id);
    const index = products.findIndex(
        p => p.id === prodID
    );

    if(index === -1){
        return res.status(404).json({message: "student not found"});
    }

    products[index] = req.body;

    res.status(200).json({
        message: "product details replaced successfully",
        products: products[index]
    });
});


//6. PUT (update stock value)
app.put("/products/:id/stock", (req,res)=>{
    const prodID = Number(req.params.id);
    const index = products.findIndex( p=> p.id === prodID );
    products[index].stock = req.body.stock;

    res.status(200).json({
        message: "product stock replaced successfully",
        products: products[index]
    })
})


//7. PUT (update)
app.put("/products/:id/price", (req,res)=>{
    const prodID = Number(req.params.id);
    const index = products.findIndex( p=> p.id === prodID );
    products[index].price = req.body.price;

    res.status(200).json({
        message: "product price replaced successfully",
        product : products[index]
    })
})








app.listen(3000,()=>{
    console.log("Server running at 3000")
})