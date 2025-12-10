"use client";

import { useRouter } from "next/navigation";
import { useState, FormEvent } from "react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Card, CardContent } from "@/app/components/ui/card";
import { API_BASE } from "@/app/lib/config";

export default function RegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  // State for age (from previous modification)
  const [age, setAge] = useState<number | string>(""); 
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleRegister(e: FormEvent) {
    e.preventDefault();
    
    if (loading) return; 

    setError("");

    // Input Validation (Age field is correctly validated)
    if (!username.trim() || !password.trim() || !age) {
      setError("Please fill out all fields.");
      return;
    }
    
    const numericAge = Number(age);
    if (isNaN(numericAge) || numericAge <= 0 || !Number.isInteger(numericAge)) {
      setError("Please enter a valid age.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, age: numericAge }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Registration failed.");
        setLoading(false);
        return;
      }

      setSuccess(true);
      setUsername("");
      setPassword("");
      setAge(""); 
    } catch {
      setError("Server error. Try again later.");
    } finally {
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
            Create Account
          </h1>

          {success ? (
            <div className="space-y-4 text-center">
              <p className="text-[#b886a0] font-semibold text-lg">
                Registered successfully! Welcome to your dashboard.
              </p>

              <Button
                // Button Style: Rose/Magenta background
                className="w-full bg-[#d6a3c0] hover:bg-[#b886a0] text-white font-bold transition-all duration-300 shadow-md shadow-pink-200/50"
                onClick={() => router.push("/login")}
              >
                Go to Login
              </Button>
            </div>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              {/* Input Styles: Light background, rose/brown text */}
              <Input
                className="bg-[#fff9f9] text-[#4b3c3c] border-[#f0e4e4] placeholder-[#7c6a6a] focus:border-[#d6a3c0] transition-colors"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />

              {/* Age Input */}
              <Input
                type="number"
                className="bg-[#fff9f9] text-[#4b3c3c] border-[#f0e4e4] placeholder-[#7c6a6a] focus:border-[#d6a3c0] transition-colors"
                placeholder="Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                min="1" 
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
                {loading ? "Creating Account..." : "Register"}
              </Button>
            </form>
          )}

          {!success && (
            <Button
              variant="link"
              // Link Style: Accent color link
              className="mt-2 w-full text-[#b886a0] hover:text-[#a1708a] transition-colors"
              onClick={() => router.push("/login")}
            >
              Already have an account? Sign In
            </Button>
          )}

          <Button
            variant="link"
            // Link Style: Accent color link
            className="w-full text-[#b886a0] hover:text-[#a1708a] transition-colors"
            onClick={() => router.push("/")}
          >
            Back to Home
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}