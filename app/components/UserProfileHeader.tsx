"use client";

import { Name, Avatar } from "@coinbase/onchainkit/identity";

export function UserProfileHeader() {
  return (
    <div className="flex items-center space-x-3 p-4 bg-surface rounded-lg shadow-sm border border-gray-100">
      <Avatar className="w-12 h-12" />
      <div className="flex-1">
        <Name className="text-lg font-semibold text-text-primary" />
        <p className="text-sm text-text-secondary">Ready to try new styles!</p>
      </div>
    </div>
  );
}
