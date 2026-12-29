"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { authService } from "@/features/auth/services/auth.service";
import { USER_QUERY_KEY } from "@/features/auth/hooks/useAuth";
import { getRoleHome, isSafeRedirect } from "@/lib/routes";

function GoogleSuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const attemptedRef = useRef(false);

  useEffect(() => {
    if (attemptedRef.current) return;
    attemptedRef.current = true;

    async function handleGoogleSuccess() {
      try {
        const response = await authService.getMe();
        if (response?.user) {
          queryClient.setQueryData(USER_QUERY_KEY, {
            success: true,
            user: response.user,
          });

          const redirectParam = searchParams.get("redirect");
          if (redirectParam && isSafeRedirect(redirectParam)) {
            router.replace(redirectParam);
            return;
          }

          const destination = getRoleHome(response.user.role);
          router.replace(destination);
        } else {
          setErrorMsg("Authentication credentials were not returned.");
          setTimeout(() => router.replace("/login"), 2000);
        }
      } catch {
        setErrorMsg("Failed to verify Google sign-in session.");
        setTimeout(() => router.replace("/login"), 2000);
      }
    }

    handleGoogleSuccess();
  }, [router, searchParams, queryClient]);

  return (
    <div className="flex flex-col justify-center items-center text-center space-y-3 py-12">
      <Loader2 className="w-8 h-8 animate-spin text-coral-500 mx-auto" />
      <p className="text-sm text-neutral-600 font-medium">
        {errorMsg ? errorMsg : "Completing sign in with Google..."}
      </p>
    </div>
  );
}

export default function GoogleAuthSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-col justify-center items-center text-center space-y-3 py-12">
          <Loader2 className="w-8 h-8 animate-spin text-coral-500 mx-auto" />
          <p className="text-sm text-neutral-600 font-medium">
            Completing sign in with Google...
          </p>
        </div>
      }
    >
      <GoogleSuccessContent />
    </Suspense>
  );
}
