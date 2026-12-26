const express = require("express");

const app = express();
const PORT = 3000;

// Middleware to parse JSON requests
app.use(express.json());

// In-memory product storage
let products = [];
let nextId = 1;

// 1. CREATE A PRODUCT
app.post("/products", (req, res) => {
    const { name, price, description } = req.body;

    if (!name || price === undefined || !description) {
        return res.status(400).json({
            message: "Name, price, and description are required"
        });
    }

    if (typeof price !== "number" || price < 0) {
        return res.status(400).json({
            message: "Price must be a non-negative number"
        });
    }

    const newProduct = {
        id: nextId++,
        name,
        price,
        description
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product created successfully",
        product: newProduct
    });
});


// 2. GET ALL PRODUCTS
app.get("/products", (req, res) => {
    res.status(200).json({
        message: "Products retrieved successfully",
        products
    });
});


// 3. GET A PRODUCT BY ID
app.get("/products/:id", (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.status(200).json({
        message: "Product retrieved successfully",
        product
    });
});


// 4. UPDATE A PRODUCT
app.put("/products/:id", (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const { name, price, description } = req.body;

    if (name === undefined || price === undefined || description === undefined) {
        return res.status(400).json({
            message: "Name, price, and description are required"
        });
    }

    if (
        typeof name !== "string" || !name.trim() ||
        typeof description !== "string" || !description.trim() ||
        typeof price !== "number" || price < 0
    ) {
        return res.status(400).json({
            message: "Provide valid product details"
        });
    }

    product.name = name;
    product.price = price;
    product.description = description;

    res.status(200).json({
        message: "Product updated successfully",
        product
    });
});


// 5. DELETE A PRODUCT
app.delete("/products/:id", (req, res) => {
    const id = Number(req.params.id);

    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const deletedProduct = products.splice(productIndex, 1)[0];

    res.status(200).json({
        message: "Product deleted successfully",
        product: deletedProduct
    });
});

app.get("/", (req, res) => {
    res.send("welcome to the Product CRUD API!")
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});