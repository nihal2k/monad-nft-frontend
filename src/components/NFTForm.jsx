import React from 'react';
import ElectricBorder from './ElectricBorder';

export default function NFTForm({ name, prediction, setName, setPrediction, canMint, loading, onMint, status }) {
  return (
    <ElectricBorder color="#a855f7" speed={1} chaos={0.6} thickness={2} style={{ borderRadius: 20 }}>
      <div className="p-6 rounded-2xl bg-gradient-to-b from-purple-950/60 to-black/60">
        <h2 className="text-xl font-bold mb-4 text-purple-300">Create your NFT</h2>

        <label className="block mb-2 text-sm opacity-80">Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="w-full mb-4 px-4 py-3 rounded-xl bg-zinc-900/70 border border-purple-400/40 outline-none focus:scale-[1.01] transition"
        />

        <label className="block mb-2 text-sm opacity-80">Prediction for Monad Mainnet launch date</label>
        <input
          value={prediction}
          onChange={(e) => setPrediction(e.target.value)}
          placeholder="Example : 07-10-2025"
          className="w-full mb-6 px-4 py-3 rounded-xl bg-zinc-900/70 border border-purple-400/40 outline-none focus:scale-[1.01] transition"
        />

        <button
          disabled={!canMint || loading}
          onClick={onMint}
          className={
            "w-full py-3 rounded-2xl font-semibold transition " +
            (canMint && !loading ? "hover:scale-[1.02]" : "opacity-50 cursor-not-allowed") +
            " border border-purple-400/50 bg-purple-600/20 text-purple-200"
          }
        >
          {loading ? "Minting..." : "Mint NFT"}
        </button>

        <p className="mt-4 text-xs opacity-70 min-h-10">{status}</p>
        <ul className="mt-2 text-xs opacity-70 list-disc pl-6 space-y-1">
          <li>All fields are required.</li>
          <li>Transaction must confirm before success appears.</li>
        </ul>
      </div>
    </ElectricBorder>
  );
}