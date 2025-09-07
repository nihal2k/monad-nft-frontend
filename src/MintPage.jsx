// src/MintPage.jsx
import Footer from "./components/Footer";
import React, { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import NFTForm from "./components/NFTForm.jsx";
import NFTPreview from "./components/NFTPreview.jsx";
import { connectWallet, mintNFT } from "./eth.js";
import { uploadImageAndMetadata } from "./ipfsUpload.js";
import generateNFTImage from "./generateImage.js";
import { buildTraits } from "./utils/traits.js"; // ✅ import traits

export default function MintPage() {
  const [account, setAccount] = useState(null);
  const [name, setName] = useState("");
  const [prediction, setPrediction] = useState("");
  const [lastMint, setLastMint] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.request({ method: "eth_accounts" }).then((accs) => {
        if (accs && accs.length) setAccount(accs[0]);
      });
      window.ethereum.on("accountsChanged", (accs) =>
        setAccount(accs[0] || null)
      );
    }
  }, []);

  const canMint = name.trim() && prediction.trim() && account;

  async function onConnect() {
    const acc = await connectWallet();
    setAccount(acc);
  }

  async function onDisconnect() {
    if (window.ethereum && window.ethereum.request) {
      try {
        await window.ethereum.request({
          method: "wallet_requestPermissions",
          params: [{ eth_accounts: {} }],
        });
      } catch {}
    }
    setAccount(null);
  }

  async function handleMint() {
    if (!canMint) return;
    setLoading(true);
    setStatus("Generating traits...");
    try {
      // ✅ Generate traits
      const traits = buildTraits({ name, prediction, account });

      setStatus("Generating image...");
      const { blob } = await generateNFTImage({ name, prediction, traits });

      setStatus("Uploading to IPFS...");
      const { imageUrl, metadataUrl } = await uploadImageAndMetadata(
        blob,
        name,
        prediction,
        account,
        traits // ✅ pass traits to metadata
      );

      setStatus("Submitting transaction...");
      const tx = await mintNFT({
        tokenURI: metadataUrl,
        username: name,
        prediction,
      });

      setStatus("Waiting for confirmation...");
      await tx.wait?.();

      setStatus("Mint confirmed!");
      setLastMint({
        name,
        prediction,
        traits,
        image: imageUrl,
        tokenURI: metadataUrl,
        txHash: tx.hash,
      });

      setName("");
      setPrediction("");
    } catch (err) {
      console.error(err);
      setStatus("Error: " + (err?.message || err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: "url('/bg2.png')" }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>

      <div className="relative z-10 text-white">
        <Header
          account={account}
          onConnect={onConnect}
          onDisconnect={onDisconnect}
        />

        <main className="max-w-5xl mx-auto p-4 md:p-8 grid md:grid-cols-2 gap-8">
          <NFTForm
            name={name}
            prediction={prediction}
            setName={setName}
            setPrediction={setPrediction}
            canMint={!!canMint}
            loading={loading}
            onMint={handleMint}
            status={status}
          />
          <NFTPreview data={lastMint} />
        </main>

        {/* ✅ Replace old footer with your custom Footer component */}
        <Footer />
      </div>
    </div>
  );
}