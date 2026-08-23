const express = require("express");

require("./db/config");

const User = require("./db/User");
const Product = require("./db/Product");

const app = express();
const cors = require("cors");

const Jwt = require("jsonwebtoken");
const jwtkey = "e-comm";

app.use(cors());
app.use(express.json());

const PORT = 5000;

// Home Route
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// Register Route
app.post("/register", async (req, resp) => {
  let user = new User(req.body);

  let result = await user.save();

  result = result.toObject();

  delete result.password;

  resp.send(result);
});

// Login Route
app.post("/login", async (req, res) => {
  if (req.body.password && req.body.email) {
    let user = await User.findOne({
      email: req.body.email,
      password: req.body.password,
    }).select("-password");

    if (user) {
      Jwt.sign(
        { user },
        jwtkey,
        { expiresIn: "2h" },
        (err, token) => {
          if (err) {
            return res.send({
              result:
                "Something went wrong, Please try again later",
            });
          }

          res.send({
            user,
            auth: token,
          });
        }
      );
    } else {
      res.status(404).send({
        result: "No User found",
      });
    }
  } else {
    res.status(400).send({
      result: "Email and password are required",
    });
  }
});

// Add Product
app.post("/add-product", async (req, resp) => {
  let product = new Product(req.body);

  let result = await product.save();

  resp.send(result);
});

// Get Products
app.get("/products", async (req, resp) => {
  let products = await Product.find();

  resp.send(products);
});

// Delete Product
app.delete("/product/:id", async (req, resp) => {
  const result = await Product.deleteOne({
    _id: req.params.id,
  });

  resp.send(result);
});

// Get Single Product
app.get("/product/:id",verifyToken, async (req, resp) => {
  let result = await Product.findOne({
    _id: req.params.id,
  });

  if (result) {
    resp.send(result);
  } else {
    resp.send({
      result: "No Record Found.",
    });
  }
});

// Update Product
app.put("/product/:id", async (req, resp) => {
  let result = await Product.updateOne(
    { _id: req.params.id },
    {
      $set: req.body,
    }
  );

  resp.send(result);
});

// Search
app.get("/search/:key", verifyToken, async (req, resp) => {
  let result = await Product.find({
    $or: [
      {
        name: {
          $regex: req.params.key,
        },
      },
      {
        company: {
          $regex: req.params.key,
        },
      },
      {
        category: {
          $regex: req.params.key,
        },
      },
    ],
  });

  resp.send(result);
});

function verifyToken(req, resp, next) {
    let token = req.headers['authorization'];
    if (token) {
        token = token.split(' ')[1];
        Jwt.verify(token, jwtkey, (err, valid) => {
            if (err) {
                resp.status(401).send({ result: "Please provide valid token " })
            } else {
                next();
            }
        })
    } else {
        resp.status(403).send({ result: "Please add token with header" })
    }
}












// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});