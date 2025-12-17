import FirecrawlApp from "@mendable/firecrawl-js";

const firecrawl = new FirecrawlApp({
  apiKey: process.env.FIRECRAWL_API_KEY,
});

/**
 * Scrapes product data from a URL using Firecrawl.
 * @param {string} url - The product URL to scrape.
 * @returns {Promise<object>} - Extracted product data.
 */
export async function scrapeProduct(url) {
  if (!url) throw new Error("URL is required for scraping");

  try {
    const result = await firecrawl.scrapeUrl(url, {
      formats: ["extract"],
      extract: {
        prompt: `
          Extract the product name as 'productName', 
          current price as a number as 'currentPrice', 
          currency code (USD, EUR, etc) as 'currencyCode', 
          and product image URL as 'productImageUrl' if available.
        `,
        schema: {
          type: "object",
          properties: {
            productName: { type: "string" },
            currentPrice: { type: "number" },
            currencyCode: { type: "string" },
            productImageUrl: { type: "string" },
          },
          required: ["productName", "currentPrice"],
        },
      },
    });

    // Log full result for debugging if needed
    console.debug("Firecrawl scrape result:", result);

    const extractedData = result.extract;

    // Validate required fields
    if (!extractedData?.productName || typeof extractedData.currentPrice !== "number") {
      throw new Error("Invalid or incomplete data extracted");
    }

    // Ensure optional fields are present as empty strings if missing
    return {
      productName: extractedData.productName,
      currentPrice: extractedData.currentPrice,
      currencyCode: extractedData.currencyCode || "",
      productImageUrl: extractedData.productImageUrl || "",
    };
  } catch (error) {
    console.error("Firecrawl scrape error:", error);
    throw new Error(`Failed to scrape product from URL: ${error.message}`);
  }
}
