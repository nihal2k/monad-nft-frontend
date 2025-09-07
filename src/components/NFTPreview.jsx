// src/components/NFTPreview.jsx
import React from "react";

export default function NFTPreview({ data }) {
  if (!data) {
    return (
      <div className="p-6 rounded-2xl bg-white/10 border border-purple-400/40 text-center text-gray-300">
        <p className="italic">No NFT minted yet. Mint one to see the preview here.</p>
      </div>
    );
  }

  // Attributes from metadata
  const attrs = data.attributes || [];

  const getAttr = (type) =>
    attrs.find((a) => a.trait_type === type)?.value || "—";

  return (
    <div className="p-6 rounded-2xl bg-white/10 border border-purple-400/40 shadow-lg backdrop-blur-md">
      <h2 className="text-2xl font-bold mb-4 text-purple-300">Your NFT</h2>

      {/* NFT Image */}
      {data.image && (
        <div className="mb-4">
          <img
            src={data.image}
            alt={data.name}
            className="w-full rounded-xl border border-purple-500/40 shadow-[0_0_20px_rgba(168,85,247,0.5)]"
          />
        </div>
      )}

      {/* Basic Info */}
      <div className="space-y-1 text-sm">
        <p>
          <strong>Name:</strong> {data.name}
        </p>
        <p>
          <strong>Prediction:</strong> {data.prediction}
        </p>
      </div>

      {/* Traits */}
      <div className="mt-4 border-t border-purple-500/30 pt-4 space-y-2 text-sm">
        <p>
          <strong>Rarity:</strong> {getAttr("Rarity")}
        </p>
        <p>
          <strong>Confidence:</strong> {getAttr("Confidence")}
        </p>
        <p>
          <strong>Element:</strong> {getAttr("Element")}
        </p>
        <p>
          <strong>Constellation:</strong> {getAttr("Constellation")}
        </p>
        <p>
          <strong>Energy:</strong> {getAttr("Energy")}
        </p>
        <p>
          <strong>Epoch:</strong> {getAttr("Epoch")}
        </p>
        <p className="italic text-purple-200">
          "{getAttr("Quote")}"
        </p>
      </div>

      {/* Links */}
      <div className="mt-6 text-xs opacity-80 space-y-1">
        {data.tokenURI && (
          <p>
            Metadata:{" "}
            <a
              href={data.tokenURI}
              target="_blank"
              rel="noreferrer"
              className="text-blue-400 hover:underline"
            >
              View on IPFS
            </a>
          </p>
        )}
        {data.txHash && (
          <p>
            Tx Hash:{" "}
            <a
              href={`https://testnet.monadscan.io/tx/${data.txHash}`}
              target="_blank"
              rel="noreferrer"
              className="text-blue-400 hover:underline"
            >
              {data.txHash.slice(0, 10)}...
            </a>
          </p>
        )}
      </div>
    </div>
  );
}