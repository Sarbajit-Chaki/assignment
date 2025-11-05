import { NextResponse } from "next/server";
import Products from "@/models/Product.js";
import { connectDB } from "@/config/db";

export async function GET(request,{ params }) {
  await connectDB();
  const { slug } = await params;
  const res = await Products.findOne({ slug: slug });
  return NextResponse.json(res);
}

export async function PUT(req, { params }) {
    await connectDB();
  const adminKey = req.headers.get("x-admin-key");

  if (adminKey !== process.env.ADMIN_KEY) {
    return NextResponse.json(
      { error: "Unauthorized: Invalid admin key" },
      { status: 401 }
    );
  }

  const { slug:id } = await params;

  const product = await Products.findOne({_id: id});

  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  const body = await req.json();
  const {
    name,
    slug,
    description,
    price,
    category,
    size,
    variants,
    isFeatured,
  } = body;

  // Update product fields (only if provided)
  if (name) product.name = name;
  if (slug) product.slug = slug;
  if (description) product.description = description;
  if (price !== undefined) product.price = price;
  if (category) product.category = category;
  if (size && Array.isArray(size)) product.size = size;
  if (isFeatured !== undefined) product.isFeatured = isFeatured;

  // Update variants if provided
  if (variants && Array.isArray(variants)) {
    // Validate each variant
    for (const variant of variants) {
      if (!variant.color || !variant.image || variant.stock == null) {
        return NextResponse.json(
          { error: "Each variant must include color, image, and stock." },
          { status: 400 }
        );
      }
    }
    product.variants=variants
  }

  await product.save();
  return NextResponse.json({
    message: "Product updated successfully",
    product,
  });
}
