import brandsData from './brands.json';

export interface BrandPlan {
  name: string;
  cycle: string;
  price: number;
  traffic: string;
  trafficPeriod: string;
  monthlyEquivalent: number | null;
  perGbCost: number | null;
  note?: string;
}

export interface BrandRecord {
  brandId: string;
  slug: string;
  name: string;
  englishName: string;
  aliases: string[];
  tier: number;
  promotionRank: number;
  isPrimaryFlagship?: boolean;
  isArchive?: boolean;
  accentColor: string;
  logo: string | null;
  sinceYear: number | null;
  officialWebsite: string;
  registerUrl: string;
  alternateRegisterUrl?: string;
  urlStatus: string;
  couponCode: string;
  couponDiscount: string;
  lineArchitecture: string[];
  protocols: string[];
  clientMode: 'custom-only' | 'third-party-only' | 'both' | 'pending-verification';
  clientModeLabel: string;
  customClientInfo: string;
  compatibleClients: string[];
  supportedOS: string[];
  deviceLimit: string;
  nodeCountText: string;
  regions: string[];
  paymentMethods: string[];
  entryMonthlyEquivalent: string;
  plans: BrandPlan[];
  speedtests: {
    measuredAssets: Array<{
      file: string;
      testedAt: string;
      tool: string;
      protocol: string;
      dataStatus: string;
      note: string;
    }>;
    historicalSummary?: string;
    historical20261019: {
      date: string;
      condition: string;
      dataStatus: string;
      conflictNote?: string;
      rows: Array<{ region: string; latencyMs: number; downloadMbps: number }>;
    } | null;
  };
  streamingAndAi: Record<string, string | undefined>;
  pros: string[];
  cons: string[];
  risks: string[];
  refundPolicy: string;
  dataConflicts: string[];
  verifiedAt: string;
  updatedAt: string;
}

export const brands = brandsData as BrandRecord[];

export const brandMap: Record<string, BrandRecord> = Object.fromEntries(
  brands.map((b) => [b.brandId, b])
);

export const affiliateDisclosureText =
  '含推广链接，通过链接注册可能为本站带来佣金，不影响用户支付价格。';

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return brands.find((b) => b.slug === slug || b.brandId === slug);
}

export function getBrandRegisterUrl(slug: string): string {
  return getBrandBySlug(slug)?.registerUrl || '/brands/';
}
