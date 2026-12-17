"use client";

import { useEffect, useRef } from "react";
import { useAuth } from "@clerk/nextjs";
import { useCartStore } from "@/store/cartStore";

export function CartAuthSync() {
  const { isLoaded, isSignedIn } = useAuth();
  const clearCart = useCartStore((state) => state.clearCart);
  const setDrawerOpen = useCartStore((state) => state.setDrawerOpen);
  const clearToast = useCartStore((state) => state.clearToast);
  const itemsCount = useCartStore((state) => state.items.length);
  const hasCoupon = useCartStore((state) => state.coupon !== null);
  const wasSignedInRef = useRef<boolean | null>(null);

  useEffect(() => {
    if (!isLoaded) return;

    if (isSignedIn) {
      wasSignedInRef.current = true;
      return;
    }

    // User is signed out (either clicked Sign Out or loaded page unauthenticated)
    if (wasSignedInRef.current === true || itemsCount > 0 || hasCoupon) {
      clearCart();
      setDrawerOpen(false);
      clearToast();
    }
    wasSignedInRef.current = false;
  }, [isLoaded, isSignedIn, itemsCount, hasCoupon, clearCart, setDrawerOpen, clearToast]);

  return null;
}
