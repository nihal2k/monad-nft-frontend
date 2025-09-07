import React from 'react';
import GradientText from './GradientText';

export default function Header({ account, onConnect, onDisconnect }) {
  return (
    <header className="sticky top-0 backdrop-blur bg-black/30 border-b border-zinc-800">
      <div className="max-w-5xl mx-auto p-4 flex items-center justify-between">
        <GradientText
          colors={["#a855f7", "#ffffff", "#3b82f6", "#ec4899"]}
          animationSpeed={6}
          showBorder={false}
          className="text-2xl md:text-3xl font-extrabold select-none"
        >
          MONAD • Prediction NFT
        </GradientText>

        <div className="flex items-center gap-3">
          {account ? (
            <>
              <span className="text-xs md:text-sm px-3 py-1 rounded-full border neon-border">
                {account.slice(0, 6)}…{account.slice(-4)}
              </span>
              <button
                onClick={onDisconnect}
                className="px-4 py-2 rounded-2xl border neon-border hover:scale-105 transition"
              >
                Disconnect
              </button>
            </>
          ) : (
            <button
              onClick={onConnect}
              className="px-4 py-2 rounded-2xl border neon-border hover:scale-105 transition animate-float"
            >
              Connect Wallet
            </button>
          )}
        </div>
      </div>
    </header>
  );
}