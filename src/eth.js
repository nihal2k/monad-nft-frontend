import { ethers } from 'ethers';

// Provided private key (fallback signer if MetaMask not available)
const FALLBACK_PRIVATE_KEY =
  '824ffe6f6b0630254eb67675184d526c5d7031b16eb4d29caa78d8441ca3d162';

const RPC_URL = 'https://testnet-rpc.monad.xyz';

// Your deployed contract address
const CONTRACT_ADDRESS = '0x364343f91fdfd945889fD855C2C5fCf969150e9D';

const ABI = [
  "function mintNFT(string tokenURI, string username, uint8 rarity, string prediction) returns (uint256)",
  "event Minted(address indexed to, uint256 indexed tokenId, string tokenURI, string username, uint8 rarity, string prediction)"
];

// ---------- Helpers ----------
function getFallbackSigner() {
  const provider = new ethers.JsonRpcProvider(RPC_URL);
  const wallet = new ethers.Wallet(FALLBACK_PRIVATE_KEY, provider);
  return wallet;
}

function deriveRarity(predictionStr) {
  // Simple deterministic rarity based on string hash
  let h = 0;
  for (let i = 0; i < predictionStr.length; i++) {
    h = (h * 31 + predictionStr.charCodeAt(i)) >>> 0;
  }
  return (h % 3) + 1; // 1..3
}

// ---------- Exports ----------
export async function connectWallet() {
  if (!window.ethereum) {
    alert(
      'MetaMask not detected – using fallback signer (private key). You can still mint, but account display requires MetaMask.'
    );
    return await getFallbackSigner().getAddress();
  }
  const accs = await window.ethereum.request({ method: 'eth_requestAccounts' });
  return accs?.[0] || null;
}

export async function mintNFT({ tokenURI, username, prediction }) {
  const rarity = deriveRarity(prediction);
  let signer;

  if (window.ethereum) {
    const provider = new ethers.BrowserProvider(window.ethereum);
    signer = await provider.getSigner();
  } else {
    signer = getFallbackSigner();
  }

  if (!CONTRACT_ADDRESS) {
    throw new Error(
      "CONTRACT_ADDRESS not set. Please update eth.js with your deployed address."
    );
  }

  const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);

  console.log('Mint args:', { tokenURI, username, rarity, prediction });
  const tx = await contract.mintNFT(tokenURI, username, rarity, prediction);
  console.log('Tx sent:', tx.hash);

  // Wait for confirmation
  const receipt = await tx.wait();
  console.log('Tx confirmed:', receipt);

  return receipt;
}