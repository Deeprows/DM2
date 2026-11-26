export type InspectionMethod = 'PHYSICAL_HUB' | 'REMOTE_INSPECTION' | 'NONE';

export type VerificationBadgeType = 
  | 'PRODUCT_INSPECTED'      // Physical Hub Inspection Passed
  | 'REMOTE_VERIFIED'        // Remote Document & Media Verified
  | 'SELLER_VERIFIED'        // Seller Identity & Business Verified
  | 'ORDER_VERIFICATION_PASSED';

export type ProductCondition = 
  | 'Brand New' 
  | 'Like New' 
  | 'Excellent Condition' 
  | 'Good Condition' 
  | 'Fair Condition' 
  | 'Refurbished';

export type DeliveryMethodType = 
  | 'LOCAL_PICKUP' 
  | 'DOMESTIC_SHIPPING' 
  | 'DIASPORA_EXPRESS' 
  | 'HUB_DISPATCH';

export interface Product {
  id: string;
  title: string;
  category: string;
  subcategory: string;
  description: string;
  price: number; // in base USD
  currency: string;
  condition: ProductCondition;
  quantity: number;
  brand: string;
  model?: string;
  specifications: Record<string, string>;
  originCountry: string;
  originCountryCode: string;
  city: string;
  sellerId: string;
  sellerName: string;
  sellerRating: number;
  sellerVerified: boolean;
  inspectionMethod: InspectionMethod;
  verificationBadge: VerificationBadgeType;
  verificationDetails?: {
    hubName?: string;
    inspectorRef?: string;
    checklistPassed: string[];
    inspectedDate: string;
  };
  deliveryMethods: DeliveryMethodType[];
  supportedDestinations: string[]; // country codes: 'NG', 'GH', 'KE', 'GB', 'US', 'CA', 'FR', 'ZA', etc.
  images: string[];
  thumbnailGradient?: string;
  iconName?: string;
  rating: number;
  reviewsCount: number;
  isTrending?: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
  returnEligibility: '14-Day Return' | '7-Day Return' | 'Final Sale (Perishable)' | 'Inspection Guarantee';
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  itemCount: number;
  icon: string;
  subcategories: string[];
}

export interface SellerStore {
  id: string;
  storeName: string;
  tagline: string;
  description: string;
  logo: string;
  country: string;
  countryCode: string;
  city: string;
  memberSince: string;
  sellerVerified: boolean;
  rating: number;
  completedOrders: number;
  responseTime: string;
  specialties: string[];
  inspectionHubAffiliation: string;
}

export interface CountryConfig {
  code: string;
  name: string;
  flag: string;
  currency: string;
  currencySymbol: string;
  exchangeRateToUSD: number; // 1 USD = X Currency
  cities: string[];
  supportedDelivery: boolean;
  hasPhysicalHub: boolean;
  hubLocation?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'order' | 'verification' | 'seller' | 'security' | 'announcement';
  actionUrl?: string;
}

export interface HubLocation {
  id: string;
  name: string;
  country: string;
  city: string;
  address: string;
  status: 'Operational' | 'Expanding';
  services: string[];
  staffCount: number;
  operatingHours: string;
}

export type TrackingStep = 
  | 'ORDER_PLACED' 
  | 'HUB_INTAKE' 
  | 'QUALITY_INSPECTED' 
  | 'IN_TRANSIT' 
  | 'OUT_FOR_DELIVERY' 
  | 'DELIVERED';

export interface TrackingEvent {
  step: TrackingStep;
  title: string;
  description: string;
  location: string;
  timestamp: string;
  status: 'completed' | 'current' | 'upcoming';
  inspectionDetails?: {
    hubName: string;
    inspectorId: string;
    checklistPassed: string[];
  };
}

export interface OrderTrackingInfo {
  orderId: string;
  trackingNumber: string;
  product: Product;
  quantity: number;
  totalPaid: number;
  currency: string;
  destinationCity: string;
  destinationCountry: string;
  originHub: string;
  courierName: string;
  estimatedDeliveryDate: string;
  currentStatus: TrackingStep;
  events: TrackingEvent[];
}

