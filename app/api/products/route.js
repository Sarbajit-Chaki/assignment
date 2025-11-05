import Products from "@/models/Product.js";
import { NextResponse } from "next/server";
import { connectDB } from "@/config/db";

export async function GET() {
  await connectDB();
  try {
    const res = await Products.find({});
    return NextResponse.json(res);
  } catch (error) {
    return NextResponse.json({ error: error }, { status: 500 });
  }
}

export async function POST(req) {
  await connectDB();

  // Admin protection using key from .env.local
  const adminKey = req.headers.get("x-admin-key");

  if (adminKey !== process.env.ADMIN_KEY) {
    return NextResponse.json(
      { error: "Unauthorized: Invalid admin key" },
      { status: 401 }
    );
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

  if (
    !name ||
    !slug ||
    !description ||
    !price ||
    !variants ||
    !Array.isArray(variants) ||
    variants.length === 0
  ) {
    return NextResponse.json(
      {
        error:
          "Missing required fields: name, slug, description, price, and at least one variant.",
      },
      { status: 400 }
    );
  }

  // Check if product slug already exists
  const existing = await Products.findOne({ slug });
  if (existing) {
    return NextResponse.json(
      { error: "Product with this slug already exists." },
      { status: 400 }
    );
  }

  // Validate variant structure
  for (const variant of variants) {
    if (!variant.color || !variant.image || variant.stock == null) {
      return NextResponse.json(
        { error: "Each variant must include color, image, and stock." },
        { status: 400 }
      );
    }
  }

  const product = new Products({
    name,
    slug: slug,
    description,
    price,
    category,
    size,
    variants,
    isFeatured: isFeatured || false,
  });

  await product.save();

  return NextResponse.json(
    { message: "Product created successfully", product },
    { status: 201 }
  );
}
