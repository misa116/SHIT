/*import Product from "../models/productModal.js";
import { asyncHandler } from "../utils/asyncHandler.js";



export const createProduct = asyncHandler(async (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(403).json({ message: "Name is required" });
  }


export const createProduct = asyncHandler(async (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Name is required" });
  }



  const product = await Product.create({
    ...req.body,
    user: req.user._id,
  });

  res.status(201).json(product);
});

export const getProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({});

  res.status(201).json({ count: products.length, products });
});

export const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    res.status(201).json(product);
  } else {
    res.status(401).json({ message: "product Not Foound !" });
  }
});

export const updateProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const product = await Product.findById(id);

  if (!product) {
    res.status(403);
    throw new Error("Product Not Found");
  }

  const updatedProduct = await Product.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(201).json(updateProduct);
});



export const deleteProduct = asyncHandler (async (req, res) => {
  const product = await Product.findById(req.params.id);

    if(!product) {
      return res.status(403).json("Product Not Found")
    }

    if(product) {
      await Product.deleteOne({_id: product._id});
    res.status(201).json({message :"Product Deleted"})
    } else {
      res.status(401)
      throw new Error("Not Found")
    }
});



*/









/* wrks wrks gna test images tho 2 22 2026 
import Product from "../models/productModal.js";
import { asyncHandler } from "../utils/asyncHandler.js";

// ✅ Create Product (Admin only)
export const createProduct = asyncHandler(async (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Name is required" });
  }

  // 🔥 Parse manufacturers & suppliers from FormData
  if (req.body.manufacturers) {
    req.body.manufacturers = JSON.parse(req.body.manufacturers);
  }

  if (req.body.suppliers) {
    req.body.suppliers = JSON.parse(req.body.suppliers);
  }

let images = [];

if (req.files && req.files.length > 0) {
images = req.files.map(
  (file) => file.path || file.secure_url
);}
  
const product = await Product.create({
  ...req.body,
  images,           // new multiple images
  image: images[0] || "", // optional fallback
  user: req.user._id,
});

  res.status(201).json(product);
});

// ✅ Get all products (Public)
export const getProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({});
  res.status(200).json({ count: products.length, products });
});

// ✅ Get single product (Public)
export const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product Not Found!" });
  }

  res.status(200).json(product);
});

// ✅ Update product (Admin only)
export const updateProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const product = await Product.findById(id);

  if (!product) {
    return res.status(404).json({ message: "Product Not Found" });
  }

  // 🔥 Parse manufacturers & suppliers
  if (req.body.manufacturers) {
    req.body.manufacturers = JSON.parse(req.body.manufacturers);
  }

  if (req.body.suppliers) {
    req.body.suppliers = JSON.parse(req.body.suppliers);
  }

  if (req.files && req.files.length > 0) {
  const images = req.files.map((file) => file.path || file.secure_url);
  req.body.images = images;
  req.body.image = images[0]; // keep fallback
}

  const updatedProduct = await Product.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json(updatedProduct);
});

// ✅ Delete product (Admin only)
export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product Not Found" });
  }

  await Product.deleteOne({ _id: product._id });

  res.status(200).json({ message: "Product Deleted" });
});
*/



      
import Product from "../models/productModal.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import UomLayout from "../models/uomLayoutModel.js";


// ✅ Create Product (Admin only)
export const createProduct = asyncHandler(async (req, res) => {
  const { name } = req.body;

delete req.body.imageSearch;
  
  if (!name) {
    return res.status(400).json({ message: "Name is required" });
  }

  // 🔥 Parse manufacturers & suppliers from FormData
  if (req.body.manufacturers) {
    req.body.manufacturers = JSON.parse(req.body.manufacturers);
  }

  if (req.body.suppliers) {
    req.body.suppliers = JSON.parse(req.body.suppliers);
  }

let images = [];

if (req.files && req.files.length > 0) {
images = req.files.map(
  (file) => file.path || file.secure_url
);}
  
const product = await Product.create({
  ...req.body,
  images,           // new multiple images
  image: images[0] || "", // optional fallback
  user: req.user._id,
});

  res.status(201).json(product);
});

// ✅ Get all products (Public)
export const getProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({});
  res.status(200).json({ count: products.length, products });
});

// ✅ Get single product (Public)
export const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product Not Found!" });
  }

  res.status(200).json(product);
});

export const updateProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;

delete req.body.imageSearch;
  
  const product = await Product.findById(id);

  if (!product) {
    return res.status(404).json({ message: "Product Not Found" });
  }

  // Parse JSON fields if sent as FormData
  if (req.body.manufacturers) {
    req.body.manufacturers = JSON.parse(req.body.manufacturers);
  }

  if (req.body.suppliers) {
    req.body.suppliers = JSON.parse(req.body.suppliers);
  }

  let images = [];

  // ✅ Keep existing images that frontend sent back
  if (req.body.existingImages) {
    images = JSON.parse(req.body.existingImages);
  }

  // ✅ Add newly uploaded images
  if (req.files && req.files.length > 0) {
    const newUploaded = req.files.map(
      (file) => file.path || file.secure_url
    );
    images = [...images, ...newUploaded];
  }

  req.body.images = images;
  req.body.image = images[0] || ""; // fallback first image

// Detect changes to product pictures
const previousImages = [
  ...new Set(
    [product.image, ...(product.images || [])].filter(Boolean)
  ),
];

const nextImages = [...new Set(images.filter(Boolean))];

const imagesChanged =
  previousImages.length !== nextImages.length ||
  previousImages.some((img) => !nextImages.includes(img));

if (imagesChanged) {
  req.body.imageSearch = [];
}

  
  const updatedProduct = await Product.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json(updatedProduct);
});








// ✅ Delete product (Admin only)
export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product Not Found" });
  }

  await Product.deleteOne({ _id: product._id });

  res.status(200).json({ message: "Product Deleted" });
});


// =========================================================
// PRODUCT NAME FILTER ORGANIZATION
// =========================================================

const PRODUCT_NAME_LAYOUT_ID = "inventory-product-name-layout";


// Get saved product name groups
export const getProductNameLayout = asyncHandler(async (req, res) => {
  const savedLayout = await UomLayout.findById(
    PRODUCT_NAME_LAYOUT_ID
  );

  const layout =
    savedLayout ||
    new UomLayout({
      _id: PRODUCT_NAME_LAYOUT_ID,
      headers: [
        {
          id: "ungrouped",
          label: "Ungrouped",
          heights: [],
        },
      ],
      assignments: [],
      fallbackHeaderId: "ungrouped",
    });

  res.status(200).json({
    headers: layout.headers,
    assignments: layout.assignments,
    fallbackHeaderId: layout.fallbackHeaderId,
  });
});


// Save product name groups — Admin only
export const saveProductNameLayout = asyncHandler(async (req, res) => {
  if (!req.user?.isAdmin) {
    return res.status(403).json({
      message: "Admin access required.",
    });
  }

  const {
    headers,
    assignments,
    fallbackHeaderId,
  } = req.body;

  if (
    !Array.isArray(headers) ||
    headers.length === 0 ||
    !Array.isArray(assignments)
  ) {
    return res.status(400).json({
      message: "Invalid product name layout.",
    });
  }

  const validHeaders = headers.every(
    (header) =>
      header &&
      typeof header.id === "string" &&
      header.id.trim() &&
      typeof header.label === "string" &&
      header.label.trim()
  );

  if (!validHeaders) {
    return res.status(400).json({
      message: "Invalid header information.",
    });
  }

  const headerIds = new Set(
    headers.map((header) => header.id)
  );

  const headerNames = new Set(
    headers.map((header) =>
      header.label.trim().toLowerCase()
    )
  );

  if (
    headerIds.size !== headers.length ||
    headerNames.size !== headers.length
  ) {
    return res.status(400).json({
      message: "Duplicate headers are not allowed.",
    });
  }

  if (!headerIds.has(fallbackHeaderId)) {
    return res.status(400).json({
      message: "A valid fallback header is required.",
    });
  }

  const validAssignments = assignments.every(
    (item) =>
      item &&
      typeof item.uomKey === "string" &&
      item.uomKey.trim() &&
      headerIds.has(item.headerId)
  );

  if (!validAssignments) {
    return res.status(400).json({
      message: "Invalid product name assignment.",
    });
  }

  const assignmentKeys = new Set(
    assignments.map((item) => item.uomKey)
  );

  if (assignmentKeys.size !== assignments.length) {
    return res.status(400).json({
      message: "Duplicate assignments are not allowed.",
    });
  }

  const layout = await UomLayout.findByIdAndUpdate(
    PRODUCT_NAME_LAYOUT_ID,
    {
      $set: {
        headers: headers.map((header) => ({
          id: header.id,
          label: header.label.trim(),
          heights: [],
        })),
        assignments: assignments.map((item) => ({
          uomKey: item.uomKey,
          headerId: item.headerId,
        })),
        fallbackHeaderId,
      },
    },
    {
      new: true,
      upsert: true,
      runValidators: true,
    }
  );

  res.status(200).json({
    success: true,
    headers: layout.headers,
    assignments: layout.assignments,
    fallbackHeaderId: layout.fallbackHeaderId,
  });
});


