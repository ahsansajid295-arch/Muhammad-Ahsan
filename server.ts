import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { GoogleGenAI } from "@google/genai";

let products = [
  {
    id: "1",
    title: "Apple iPhone 15 Pro Max 256GB Natural Titanium 5G With FaceTime - Middle East Version",
    brand: "Apple",
    price: 4599,
    originalPrice: 5099,
    discount: 10,
    rating: 4.8,
    reviews: 1245,
    image: "https://picsum.photos/seed/iphone15/400/400",
    delivery: "Tomorrow, 23 Mar",
    stock: "In Stock",
    condition: "New",
    vendorId: "v1",
    category: "Mobiles"
  },
  {
    id: "2",
    title: "Sony PlayStation 5 Console (Disc Version) With Controller",
    brand: "Sony",
    price: 1899,
    originalPrice: 2199,
    discount: 14,
    rating: 4.9,
    reviews: 892,
    image: "https://picsum.photos/seed/ps5/400/400",
    delivery: "Tomorrow, 23 Mar",
    stock: "In Stock",
    condition: "New",
    vendorId: "v2",
    category: "Gaming"
  },
  {
    id: "3",
    title: "Samsung Galaxy S24 Ultra, 256GB, Titanium Black, 5G Mobile Phone",
    brand: "Samsung",
    price: 4299,
    originalPrice: 5099,
    discount: 16,
    rating: 4.7,
    reviews: 534,
    image: "https://picsum.photos/seed/s24/400/400",
    delivery: "Tomorrow, 23 Mar",
    stock: "In Stock",
    condition: "New",
    vendorId: "v1",
    category: "Mobiles"
  },
  {
    id: "4",
    title: "Dyson V15 Detect Absolute Cordless Vacuum Cleaner",
    brand: "Dyson",
    price: 2799,
    originalPrice: 2999,
    discount: 7,
    rating: 4.6,
    reviews: 321,
    image: "https://picsum.photos/seed/dyson/400/400",
    delivery: "Tomorrow, 23 Mar",
    stock: "Only 3 left",
    condition: "New",
    vendorId: "v3",
    category: "Home Appliances"
  }
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));

  // API routes FIRST
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Mock Products API
  app.get("/api/products", (req, res) => {
    res.json(products);
  });

  app.post("/api/products", (req, res) => {
    const newProduct = {
      id: Math.random().toString(36).substr(2, 9),
      ...req.body
    };
    products.unshift(newProduct);
    res.json(newProduct);
  });

  app.delete("/api/products/:id", (req, res) => {
    products = products.filter(p => p.id !== req.params.id);
    res.json({ success: true });
  });

  app.post("/api/generate-image", async (req, res) => {
    try {
      const { productName } = req.body;
      if (!productName) {
        return res.status(400).json({ error: "Product name is required" });
      }

      const prompt = `Detailed product feature breakdown of ${productName}, exploded view or highlighted sections, minimal icons, modern UI labels, neon blue accent lines, clean infographic style, white or dark background, ultra sharp, tech-focused, Amazon A+ content style. Side by side comparison of ${productName} vs competitor, clean layout, minimal design, clear labels, modern ecommerce infographic style, high contrast, white background, premium look, easy readability, professional marketing visual`;

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY is not set" });
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: prompt }]
        }
      });

      let base64Image = '';
      if (response.candidates && response.candidates[0].content.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            base64Image = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
            break;
          }
        }
      }

      if (base64Image) {
        res.json({ imageUrl: base64Image });
      } else {
        res.status(500).json({ error: "Failed to generate image. No image data returned." });
      }
    } catch (error: any) {
      console.error("Image generation error:", error);
      res.status(500).json({ error: error.message || "Internal server error" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
