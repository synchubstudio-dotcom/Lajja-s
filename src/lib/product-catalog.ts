import { PRODUCTS } from "@/data/products";
import { getDatabase } from "@/lib/mongodb";
import { SITE_CONFIG } from "@/lib/constants";
import { PackOption, Product } from "@/types/product";
import { cache } from "react";

const FALLBACK_PRODUCT_IMAGE =
  "https://upload.wikimedia.org/wikipedia/commons/b/bc/Thepla_2.jpg";

export function normalizeProductRecord(
  raw: Record<string, unknown>,
  mongoId?: string
): Product {
  const slug =
    typeof raw.slug === "string" && raw.slug.trim()
      ? raw.slug.trim()
      : mongoId || "product";
  const id =
    typeof raw.id === "string" && raw.id.trim()
      ? raw.id.trim()
      : mongoId || `prod-${slug}`;
  const name =
    typeof raw.name === "string" && raw.name.trim() ? raw.name.trim() : "Gujarati Snack";
  const categorySlug = (
    typeof raw.categorySlug === "string" && raw.categorySlug.trim()
      ? raw.categorySlug.trim()
      : "thepla"
  ) as Product["categorySlug"];
  const categoryName =
    typeof raw.categoryName === "string" && raw.categoryName.trim()
      ? raw.categoryName.trim()
      : categorySlug;

  const basePrice = typeof raw.price === "number" && !Number.isNaN(raw.price) ? raw.price : 150;
  const compareAtPrice =
    typeof raw.compareAtPrice === "number" && !Number.isNaN(raw.compareAtPrice)
      ? raw.compareAtPrice
      : undefined;
  const sku =
    typeof raw.sku === "string" && raw.sku.trim()
      ? raw.sku.trim()
      : `LJ-${slug.toUpperCase().slice(0, 8)}`;

  const rawImages = Array.isArray(raw.images)
    ? raw.images.filter(
        (img): img is Product["images"][number] =>
          typeof img === "object" &&
          img !== null &&
          typeof (img as { url?: unknown }).url === "string" &&
          Boolean((img as { url: string }).url.trim())
      )
    : [];

  const images: Product["images"] =
    rawImages.length > 0
      ? rawImages
      : [{ url: FALLBACK_PRODUCT_IMAGE, alt: name, isPrimary: true }];

  const rawPacks = Array.isArray(raw.packOptions)
    ? raw.packOptions.filter(
        (p): p is PackOption =>
          typeof p === "object" &&
          p !== null &&
          typeof (p as { size?: unknown }).size === "string" &&
          typeof (p as { price?: unknown }).price === "number"
      )
    : [];

  const packOptions: PackOption[] =
    rawPacks.length > 0
      ? rawPacks.map((p, idx) => ({
          size: p.size || `Pack #${idx + 1}`,
          weightGrams: typeof p.weightGrams === "number" ? p.weightGrams : 250,
          price: p.price,
          ...(typeof p.compareAtPrice === "number" ? { compareAtPrice: p.compareAtPrice } : {}),
          sku: p.sku || `${sku}-${idx + 1}`,
          inStock: typeof p.inStock === "boolean" ? p.inStock : true,
        }))
      : [
          {
            size: "Standard Pack (250g)",
            weightGrams: 250,
            price: basePrice,
            ...(compareAtPrice ? { compareAtPrice } : {}),
            sku,
            inStock: typeof raw.inStock === "boolean" ? raw.inStock : true,
          },
        ];

  const nutritionRaw =
    typeof raw.nutrition === "object" && raw.nutrition !== null
      ? (raw.nutrition as Partial<Product["nutrition"]>)
      : {};
  const seoRaw =
    typeof raw.seo === "object" && raw.seo !== null
      ? (raw.seo as Partial<Product["seo"]>)
      : {};

  return {
    id,
    slug,
    name,
    ...(typeof raw.gujaratiName === "string" && raw.gujaratiName
      ? { gujaratiName: raw.gujaratiName }
      : {}),
    categorySlug,
    categoryName,
    shortDescription:
      typeof raw.shortDescription === "string"
        ? raw.shortDescription
        : `Authentic handcrafted ${name} from Lajja's Foods.`,
    description:
      typeof raw.description === "string" && raw.description
        ? raw.description
        : `Freshly prepared ${name} made with traditional Gujarati spices and 100% whole wheat.`,
    ...(typeof raw.heritageStory === "string" ? { heritageStory: raw.heritageStory } : {}),
    images,
    price: basePrice,
    ...(compareAtPrice ? { compareAtPrice } : {}),
    sku,
    inStock: typeof raw.inStock === "boolean" ? raw.inStock : true,
    stockCount: typeof raw.stockCount === "number" ? raw.stockCount : 50,
    packOptions,
    ingredients: Array.isArray(raw.ingredients)
      ? raw.ingredients.filter((i): i is string => typeof i === "string")
      : [],
    dietaryTags: Array.isArray(raw.dietaryTags)
      ? raw.dietaryTags.filter((t): t is string => typeof t === "string")
      : ["100% Vegetarian"],
    nutrition: {
      servingSize: nutritionRaw.servingSize || "Approx. 50g",
      calories: typeof nutritionRaw.calories === "number" ? nutritionRaw.calories : 145,
      protein: nutritionRaw.protein || "3.5g",
      carbohydrates: nutritionRaw.carbohydrates || "21g",
      fat: nutritionRaw.fat || "5g",
      ...(nutritionRaw.fiber ? { fiber: nutritionRaw.fiber } : {}),
      ...(nutritionRaw.sodium ? { sodium: nutritionRaw.sodium } : {}),
    },
    shelfLife:
      typeof raw.shelfLife === "string" && raw.shelfLife
        ? raw.shelfLife
        : "20 Days in Ambient, 45 Days Refrigerated",
    storageInstructions:
      typeof raw.storageInstructions === "string" && raw.storageInstructions
        ? raw.storageInstructions
        : "Store in a cool, dry place away from direct sunlight.",
    shippingInfo:
      typeof raw.shippingInfo === "string" && raw.shippingInfo
        ? raw.shippingInfo
        : "Cooked fresh to order in Vadodara and dispatched within 24 hours.",
    highlights: Array.isArray(raw.highlights) ? raw.highlights : [],
    ...(typeof raw.preparationMethod === "string"
      ? { preparationMethod: raw.preparationMethod }
      : {}),
    ...(Array.isArray(raw.pairingSuggestions)
      ? { pairingSuggestions: raw.pairingSuggestions }
      : {}),
    featured: Boolean(raw.featured),
    bestSeller: Boolean(raw.bestSeller),
    rating: typeof raw.rating === "number" ? raw.rating : 4.9,
    reviewCount: typeof raw.reviewCount === "number" ? raw.reviewCount : 0,
    reviews: Array.isArray(raw.reviews) ? raw.reviews : [],
    faqs: Array.isArray(raw.faqs) ? raw.faqs : [],
    seo: {
      title: seoRaw.title || `${name} | ${SITE_CONFIG.name}`,
      description:
        seoRaw.description || `Order fresh ${name} online from ${SITE_CONFIG.name}.`,
      canonicalUrl:
        seoRaw.canonicalUrl || `${SITE_CONFIG.url}/${categorySlug}/${slug}/`,
      keywords: Array.isArray(seoRaw.keywords) ? seoRaw.keywords : [name.toLowerCase()],
    },
  };
}

// In-memory cache with 60s TTL for blazing fast subsequent loads
let cachedProducts: Product[] | null = null;
let lastFetchTime = 0;
const CACHE_TTL_MS = 60 * 1000;

export const getCatalogProducts = cache(async function getCatalogProducts(): Promise<Product[]> {
  const now = Date.now();
  if (cachedProducts && now - lastFetchTime < CACHE_TTL_MS) {
    return cachedProducts;
  }

  try {
    const db = await getDatabase();
    const products = await db
      .collection("products")
      .find()
      .sort({ name: 1 })
      .toArray();

    if (products.length > 0) {
      cachedProducts = products.map(({ _id, ...product }) =>
        normalizeProductRecord(product, _id?.toString())
      );
      lastFetchTime = now;
      return cachedProducts;
    }
  } catch (error) {
    console.warn("Using the static product catalog because MongoDB is unavailable:", error);
    if (cachedProducts) return cachedProducts;
  }

  return PRODUCTS.map((p) => normalizeProductRecord(p as unknown as Record<string, unknown>, p.id));
});

export function invalidateProductCatalogCache() {
  cachedProducts = null;
  lastFetchTime = 0;
}
