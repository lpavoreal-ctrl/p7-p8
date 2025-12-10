"use client";

import { useRouter } from "next/navigation";
import { useState, FormEvent } from "react";
import { saveToken } from "@/app/lib/auth";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Card, CardContent } from "@/app/components/ui/card";
import { API_BASE } from "@/app/lib/config";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setError("");

    // Prevent double submission
    if (loading) return;

    if (!username.trim() || !password.trim()) {
      setError("Please fill both fields.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok || !data?.accessToken) {
        setError(data.message || "Invalid login.");
        return; // loading is handled in finally
      }

      saveToken(data.accessToken);
      router.push("/dashboard");
    } catch {
      setError("Server error.");
    } finally {
      // Ensure loading state is turned off
      setLoading(false);
    }
  }

  return (
    // THEME UPDATE: Soft gradient background, feminine colors
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-[#f9f5f5] via-[#f9e9e9] to-[#ffffff] text-[#4b3c3c]">
      <Card className="w-full max-w-sm p-8 shadow-2xl rounded-2xl bg-white/95 border border-[#e8dcdc] backdrop-blur-sm">
        <CardContent>
          {/* Title - Rose Gold Gradient */}
          <h1 className="text-3xl font-serif font-extrabold mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-[#d6a3c0] to-[#b886a0]">
            Welcome Back
          </h1>

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Input Styles: Light background, rose/brown text */}
            <Input
              className="bg-[#fff9f9] text-[#4b3c3c] border-[#f0e4e4] placeholder-[#7c6a6a] focus:border-[#d6a3c0] transition-colors"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <Input
              type="password"
              className="bg-[#fff9f9] text-[#4b3c3c] border-[#f0e4e4] placeholder-[#7c6a6a] focus:border-[#d6a3c0] transition-colors"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && (
              <p className="text-red-500 text-sm font-medium text-center">
                {error}
              </p>
            )}

            <Button
              // Button Style: Rose/Magenta background
              className="w-full bg-[#d6a3c0] hover:bg-[#b886a0] text-white font-bold transition-all duration-300 shadow-md shadow-pink-200/50"
              type="submit"
              disabled={loading}
            >
              {loading ? "Verifying..." : "Login"}
            </Button>
          </form>

          <Button
            variant="link"
            // Link Style: Accent color link
            className="w-full text-[#b886a0] hover:text-[#a1708a] mt-4 transition-colors"
            onClick={() => router.push("/register")}
          >
            Don't have an account? Create one
          </Button>

          <Button
            variant="link"
            // Link Style: Accent color link
            className="w-full text-[#b886a0] hover:text-[#a1708a] mt-1 transition-colors"
            onClick={() => router.push("/")}
          >
            Back to Home
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}