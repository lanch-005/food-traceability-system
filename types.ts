
export enum UserRole {
  PRODUCER = 'PRODUCER',
  DISTRIBUTOR = 'DISTRIBUTOR',
  CONSUMER = 'CONSUMER',
  NONE = 'NONE'
}

export interface CertificateData {
  fileName: string;
  isValid: boolean;
  verificationReason: string;
}

export interface BlockData {
  timestamp: string;
  actor: string; // Name of person/entity
  role: UserRole;
  location: string;
  action: string; // e.g., "Harvested", "Received", "Sold"
  details: string; // e.g., "Quality A", "Dispatched"
  verified?: boolean;
  expiryDate?: string; // Estimated consumption/operational end date
}

export interface Block {
  index: number;
  timestamp: string;
  data: BlockData;
  previousHash: string;
  hash: string;
}

export interface Product {
  id: string; // Unique ID (QR Code Content)
  name: string;
  productionDate: string;
  origin: string;
  certificate?: CertificateData;
  chain: Block[];
  reviews: Review[];
}

export interface Review {
  user: string;
  rating: number;
  comment: string;
  timestamp: string;
}

export interface UserSession {
  username: string; // Unique ID for login
  name: string; // Display Name
  role: UserRole;
  walletBalance: number; // Green Tokens
  claimedIds: string[]; // IDs already scanned for reward
  history: string[]; // List of Product IDs interacted with (Created, Updated, or Scanned)
  // Extended Profile Info
  phone?: string;
  email?: string;
  shopName?: string;
  location?: string;
}

export interface UserAccount extends UserSession {
  password: string; // Simple password for demo
}