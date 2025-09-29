import { Suspense } from "react";

import { MarketplaceBanner, MarketplaceExplorer } from "@/components";

export default function Home() {
  return (
    <>
      <MarketplaceBanner />

      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Suspense
          fallback={
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-indigo-200 border-t-indigo-600 mx-auto mb-4"></div>
                <p className="text-gray-600 font-medium">
                  Loading digital marketplace...
                </p>
              </div>
            </div>
          }
        >
          <MarketplaceExplorer />
        </Suspense>
      </main>
    </>
  );
}
