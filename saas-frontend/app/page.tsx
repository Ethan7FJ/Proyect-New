"use client";

import { Login } from "@/features/auth/layout/login";
import { Register } from "@/features/auth/layout/register";
import { HeaderHome } from "@/features/home/layout/headerHome";
import { useState } from "react";

export default function Home() {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div className="flex min-h-screen flex-col items-center justify-between bg-white">
      <HeaderHome
        onLoginClick={() => setShowLogin(true)}
        onRegisterClick={() => setShowLogin(false)}
      />
      <main className="flex flex-grow flex-col items-center justify-center p-4">
        <h1 className="text-4xl font-bold text-gray-800">Bienvenido a nuestra aplicación SaaS</h1>
        {showLogin ? (
          <Login />
        ) : (
          <Register />
        )}
      </main>
    </div>
  );
}
