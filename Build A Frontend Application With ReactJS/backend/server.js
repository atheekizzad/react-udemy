const express = require("express");
const app = express();
const PORT = 4000;
const cors = require("cors");
const fs = require("fs");

app.use(cors());
app.use(express.json());

app.get("/products", (req, res) => {
  fs.readFile("./Dummy.json", "utf-8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "failed" });
    }
    const products = JSON.parse(data);
    res.status(200).json(products);
  });
});

app.get("/product/:id", (req, res) => {
  fs.readFile("./Dummy.json", "utf-8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "failed" });
    }
    const products = JSON.parse(data);
    const product = products.find(
      (item) => Number(item.id) === Number(req.params.id),
    );
    res.status(200).json(product);
  });
});
app.put("/product/:id", (req, res) => {
  fs.readFile("./Dummy.json", "utf-8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "failed" });
    }
    const products = JSON.parse(data);
    const productIndex = products.findIndex(
      (item) => Number(item.id) === Number(req.params.id),
    );
    products[productIndex] = { ...products[productIndex], ...req.body };

    fs.writeFile("./Dummy.json", JSON.stringify(products, null, 2), (err) => {
      if (err) {
        return res.status(500).json({ message: "failed writing" });
      }
      res.status(200).json({
        success: true,
        message: "Product updated successfully",
        product: products[productIndex],
      });
    });
  });
});
app.delete("/product/:id", (req, res) => {
  fs.readFile("./Dummy.json", "utf-8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "failed" });
    }

    const productId = Number(req.params.id);
    const products = JSON.parse(data);
    const newProduct = products.filter(
      (item) => Number(item.id) !== Number(req.params.id),
    );

    fs.writeFile("./Dummy.json", JSON.stringify(newProduct, null, 2), (err) => {
      if (err) {
        return res.status(500).json({ message: "failed writing" });
      }
      res.status(200).json({
        success: true,
        message: "Product delete successfully",
      });
    });
  });
});
app.post("/addProduct", (req, res) => {
  const product = req.body;

  fs.readFile("./Dummy.json", "utf-8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "failed" });
    }
    const products = JSON.parse(data);
    products.push(product);

    fs.writeFile("./Dummy.json", JSON.stringify(products, null, 2), (err) => {
      if (err) {
        return res.status(500).json({ message: "failed writing" });
      }
      res.status(201).json({
        success: true,
        message: "product added successfully",
        product: product,
      });
    });
  });
  /*
  means:
null → no custom filter
2 → add indentation with 2 spaces
JSON.stringify(value, replacer, space)
  */
});
app.listen(PORT, () => console.log("Server Running successfully"));
