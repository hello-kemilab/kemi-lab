import "server-only";

// ---------------------------------------------------------------------------
// Amazon Affiliate Link Builder
// 아마존 어소시에이트 태그를 삽입한 링크 생성
// ---------------------------------------------------------------------------

export function buildAffiliateUrl(amazonUrl: string): string {
  const tag = process.env.AMAZON_AFFILIATE_TAG;
  if (!tag) return amazonUrl;

  try {
    const url = new URL(amazonUrl);
    url.searchParams.set("tag", tag);
    return url.toString();
  } catch {
    return amazonUrl;
  }
}

export function buildMagicCartUrl(amazonUrls: string[]): string {
  // Amazon "Add to Cart" bulk URL pattern
  // TODO: Implement actual Amazon magic cart link when affiliate account is ready
  const tag = process.env.AMAZON_AFFILIATE_TAG ?? "";
  const asins = amazonUrls
    .map((u) => {
      try {
        const match = new URL(u).pathname.match(/\/dp\/(\w{10})/);
        return match?.[1] ?? null;
      } catch {
        return null;
      }
    })
    .filter(Boolean);

  if (asins.length === 0) return "#";

  const params = asins.map((asin, i) => `ASIN.${i + 1}=${asin}&Quantity.${i + 1}=1`).join("&");
  return `https://www.amazon.com/gp/aws/cart/add.html?${params}&tag=${tag}`;
}
