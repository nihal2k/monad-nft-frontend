
  // src/ipfsUpload.js
import { buildTraits } from "./utils/traits.js";

const PINATA_JWT ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiJhYzQ2YjFiZS0yYzA4LTQ0YmMtYjRlMy02Y2Q5YTA0OWY1MzYiLCJlbWFpbCI6ImFob25hZnNoYXJpYXJuaWhhbEBnbWFpbC5jb20iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwicGluX3BvbGljeSI6eyJyZWdpb25zIjpbeyJkZXNpcmVkUmVwbGljYXRpb25Db3VudCI6MSwiaWQiOiJGUkExIn0seyJkZXNpcmVkUmVwbGljYXRpb25Db3VudCI6MSwiaWQiOiJOWUMxIn1dLCJ2ZXJzaW9uIjoxfSwibWZhX2VuYWJsZWQiOmZhbHNlLCJzdGF0dXMiOiJBQ1RJVkUifSwiYXV0aGVudGljYXRpb25UeXBlIjoic2NvcGVkS2V5Iiwic2NvcGVkS2V5S2V5IjoiYmU2ZWU4NDAxNjUxM2MyZTI5NjUiLCJzY29wZWRLZXlTZWNyZXQiOiJkZTY4M2QyNjhhNDViMDUzN2RlNzJhODA3NTcwMDdiMGYwMjdjNjkyYzM1MGIyYmJiOTc2ODllMDZlNGQ1ODQ0IiwiZXhwIjoxNzg4Njg0MzE3fQ.wT0tBeZDmvPYsv72chNXuKpO72vn9rQj4uwdST7vkes"; // ⚠️ keep this hardcoded only for testing

/**
 * Upload raw file (Blob or File) to Pinata
 */
export async function uploadFileToIPFS(fileBlob, name, prediction) {
  const formData = new FormData();
  formData.append("file", fileBlob, `${name}-prediction.png`);

  const res = await fetch("https://api.pinata.cloud/pinning/pinFileToIPFS", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${PINATA_JWT}`,
    },
    body: formData,
  });

  if (!res.ok) {
    throw new Error(`Image upload failed: ${await res.text()}`);
  }

  const data = await res.json();
  return `https://gateway.pinata.cloud/ipfs/${data.IpfsHash}`;
}

/**
 * Upload metadata JSON to Pinata
 */
export async function uploadMetadataToIPFS(metadata) {
  const res = await fetch("https://api.pinata.cloud/pinning/pinJSONToIPFS", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${PINATA_JWT}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(metadata),
  });

  if (!res.ok) {
    throw new Error(`Metadata upload failed: ${await res.text()}`);
  }

  const data = await res.json();
  return `https://gateway.pinata.cloud/ipfs/${data.IpfsHash}`;
}

/**
 * Wrapper: Upload image + metadata
 */
export async function uploadImageAndMetadata(
  imageInput,
  name,
  prediction,
  account,
  traits
) {
  let fileBlob;

  if (imageInput instanceof Blob) {
    fileBlob = imageInput;
  } else if (typeof imageInput === "string") {
    // Base64 → Blob
    const parts = imageInput.split(",");
    const byteString = atob(parts[1]);
    const mimeString = parts[0].split(":")[1].split(";")[0];
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }
    fileBlob = new Blob([ab], { type: mimeString });
  } else {
    throw new Error("Unsupported imageInput type. Must be base64 string or Blob.");
  }

  // 1. Upload image
  const imageUrl = await uploadFileToIPFS(fileBlob, name, prediction);

  // 2. Ensure traits exist
  const finalTraits = traits || buildTraits({ name, prediction, account });

  // 3. Metadata
  const metadata = {
    name: `${name} - Monad Prediction NFT`,
    description: "Community-driven prediction for Monad Mainnet launch date.",
    image: imageUrl,
    attributes: [
      { trait_type: "Name", value: name },
      { trait_type: "Prediction", value: prediction },
      ...Object.entries(finalTraits).map(([k, v]) => ({
        trait_type: k,
        value: v,
      })),
    ],
  };

  // 4. Upload metadata
  const metadataUrl = await uploadMetadataToIPFS(metadata);

  return { imageUrl, metadataUrl, traits: finalTraits };
}