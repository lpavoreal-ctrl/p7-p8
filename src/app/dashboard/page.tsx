"use client";

import React, { useEffect, useState } from "react";
import { getToken, logoutUser } from "@/app/lib/auth";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Card, CardContent } from "@/app/components/ui/card";
import { useRouter } from "next/navigation";
import { API_BASE } from "@/app/lib/config";

interface Position {
  position_id?: number;
  position_code: string;
  position_name: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [positions, setPositions] = useState<Position[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [positionCode, setPositionCode] = useState("");
  const [positionName, setPositionName] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.push("/login");
      return;
    }
    fetchPositions();
  }, []);

  function authHeaders() {
    const token = getToken();
    return {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : "",
    };
  }

  async function fetchPositions() {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`${API_BASE}/positions`, {
        method: "GET",
        headers: authHeaders(),
      });

      if (res.status === 401) {
        logoutUser();
        router.push("/login");
        return;
      }

      if (!res.ok) throw new Error("Failed to load positions");

      const data = await res.json();
      setPositions(data);
    } catch (err: any) {
      setError(err.message || "Failed to load positions");
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateOrUpdate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const payload = {
      position_code: positionCode,
      position_name: positionName,
    };

    try {
      const res = await fetch(
        editingId
          ? `${API_BASE}/positions/${editingId}`
          : `${API_BASE}/positions`,
        {
          method: editingId ? "PUT" : "POST",
          headers: authHeaders(),
          body: JSON.stringify(payload),
        }
      );

      if (res.status === 401) {
        logoutUser();
        router.push("/login");
        return;
      }

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Failed to save position");
      }

      setPositionCode("");
      setPositionName("");
      setEditingId(null);
      fetchPositions();
    } catch (err: any) {
      setError(err.message || "Failed to save");
    }
  }

  function startEdit(position: Position) {
    setEditingId(position.position_id ?? null);
    setPositionCode(position.position_code);
    setPositionName(position.position_name);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id?: number) {
    if (!id) return;
    if (!confirm("Delete this position?")) return;

    try {
      const res = await fetch(`${API_BASE}/positions/${id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });

      if (res.status === 401) {
        logoutUser();
        router.push("/login");
        return;
      }

      if (!res.ok) throw new Error("Delete failed");

      fetchPositions();
    } catch (err: any) {
      setError(err.message || "Delete failed");
    }
  }

  function handleLogout() {
    logoutUser();
    router.push("/login");
  }

  return (
    // Feminine/Rose Gold Theme
    <div className="min-h-screen bg-[#f9f5f5] p-6 flex justify-center text-[#4b3c3c]">
      <div className="w-full max-w-4xl space-y-8">

        {/* Title and Global Actions */}
        <div className="flex justify-between items-center px-4">
          {/* TITLE CHANGE */}
          <h1 className="text-3xl font-serif font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#d6a3c0] to-[#b886a0] tracking-wider">
            💼 Position Management Board
          </h1>
          <div className="flex gap-3">
            <Button 
              className="bg-[#e0b0d0] hover:bg-[#d6a3c0] text-white" 
              onClick={fetchPositions}
            >
              Refresh Board
            </Button>
            <Button 
              variant="destructive" 
              className="bg-red-500 hover:bg-red-600 text-white" 
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>
        </div>

        {/* --- MAIN STRUCTURE: Form and List Side-by-Side --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* COLUMN 1: Form Card */}
          <div className="lg:col-span-1">
            <Card className="bg-white border border-[#e8dcdc] shadow-xl shadow-pink-100/50 rounded-xl sticky top-6">
              <CardContent className="p-6 space-y-4">
                {/* HEADING CHANGE */}
                <h2 className="text-xl font-semibold text-center text-[#b886a0] font-serif">
                  {editingId ? "✏️ Edit Position" : "➕ Add New Position"}
                </h2>

                <form onSubmit={handleCreateOrUpdate} className="space-y-4">
                  <Input
                    // PLACEHOLDER CHANGE
                    placeholder="Position Code (e.g., HR-MNGR)"
                    value={positionCode}
                    onChange={(e) => setPositionCode(e.target.value)}
                    required
                    className="bg-[#fff9f9] text-[#4b3c3c] border-[#f0e4e4] focus:border-[#d6a3c0] transition-colors"
                  />
                  <Input
                    // PLACEHOLDER CHANGE
                    placeholder="Position Name (e.g., Human Resources Manager)"
                    value={positionName}
                    onChange={(e) => setPositionName(e.target.value)}
                    required
                    className="bg-[#fff9f9] text-[#4b3c3c] border-[#f0e4e4] focus:border-[#d6a3c0] transition-colors"
                  />
                  
                  {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                  <div className="flex gap-2">
                    <Button 
                      className="flex-1 bg-[#d6a3c0] hover:bg-[#b886a0] text-white font-bold"
                      type="submit"
                    >
                      {/* BUTTON TEXT CHANGE */}
                      {editingId ? "Update Position" : "Add Position"}
                    </Button>

                    {editingId && (
                      <Button
                        variant="outline"
                        className="flex-1 border-[#d6a3c0] text-[#b886a0] hover:bg-[#fff0f0]"
                        onClick={() => {
                          setEditingId(null);
                          setPositionCode("");
                          setPositionName("");
                        }}
                      >
                        Cancel Edit
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* COLUMN 2 & 3: Position Grid */}
          <div className="lg:col-span-2">
            {/* HEADING CHANGE */}
            <h2 className="text-2xl font-serif font-bold text-[#b886a0] mb-4 border-b border-[#e8dcdc] pb-2">
              Current Positions {loading && " (Loading...)"} 
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {positions.length === 0 && !loading ? (
                <p className="col-span-2 text-center text-[#7c6a6a] py-10">No positions yet. Create your first position in the panel on the left!</p>
              ) : (
                positions.map((p) => (
                  <div
                    key={p.position_id}
                    className="bg-white border-t-4 border-[#d6a3c0] shadow-md rounded-lg p-4 space-y-3 transition-shadow hover:shadow-lg hover:shadow-pink-100/70"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-bold text-[#4b3c3c] text-lg">{p.position_name}</p>
                        <p className="text-xs font-mono text-[#b886a0] mt-1">Code: {p.position_code}</p>
                      </div>
                      <span className="text-xs font-semibold text-white bg-[#e0b0d0] px-2 py-0.5 rounded-full shadow-inner">
                        NEW
                      </span>
                    </div>

                    <div className="flex justify-end gap-2 border-t border-[#f0e4e4] pt-3">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-[#d6a3c0] text-[#b886a0] hover:bg-[#fcf5f5]"
                        onClick={() => startEdit(p)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        className="bg-red-500 hover:bg-red-600 text-white"
                        onClick={() => handleDelete(p.position_id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}