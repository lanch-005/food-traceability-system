import { Block, BlockData, Product } from '../types';

// Simple synchronous SHA-256 simulation for demo purposes
// In production, use crypto.subtle.digest (async)
const simpleHash = (str: string): string => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  // Convert to hex string
  return Math.abs(hash).toString(16).padStart(64, '0');
};

export const createGenesisBlock = (data: BlockData): Block => {
  const timestamp = new Date().toISOString();
  const index = 0;
  const previousHash = "0";
  const rawData = index + previousHash + timestamp + JSON.stringify(data);
  const hash = simpleHash(rawData);

  return {
    index,
    timestamp,
    data,
    previousHash,
    hash
  };
};

export const createNextBlock = (lastBlock: Block, data: BlockData): Block => {
  const index = lastBlock.index + 1;
  const timestamp = new Date().toISOString();
  const previousHash = lastBlock.hash;
  const rawData = index + previousHash + timestamp + JSON.stringify(data);
  const hash = simpleHash(rawData);

  return {
    index,
    timestamp,
    data,
    previousHash,
    hash
  };
};

// Initial Mock Data
const MOCK_CHAIN_ID = "organic-honey-batch-001";
const genesisData: BlockData = {
  timestamp: "2025-11-12T09:30:00Z",
  actor: "Alpine Apiculture",
  role: "PRODUCER" as any,
  location: "Swiss Alps, Region 4",
  action: "Harvested & Packed",
  details: "Raw organic honey extracted. Humidity 17%.",
  verified: true
};

const block1Data: BlockData = {
  timestamp: "2025-11-12T14:45:00Z",
  actor: "Alpine Logistics",
  role: "DISTRIBUTOR" as any,
  location: "Bern Distribution Hub",
  action: "Picked Up",
  details: "Dispatched for international shipping.",
  verified: true
};

const genesisBlock = createGenesisBlock(genesisData);
const block1 = createNextBlock(genesisBlock, block1Data);

export const initialProducts: Record<string, Product> = {
  [MOCK_CHAIN_ID]: {
    id: MOCK_CHAIN_ID,
    name: "Alpine Organic Honey",
    productionDate: "2025-11-12",
    origin: "Switzerland",
    chain: [genesisBlock, block1],
    certificate: {
      fileName: "cert_auth_001.pdf",
      isValid: true,
      verificationReason: "Verified by FoodTrace AI: Valid Organic Certification Document."
    },
    reviews: []
  }
};