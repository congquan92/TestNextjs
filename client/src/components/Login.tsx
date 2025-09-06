"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner"
import { useRouter } from 'next/navigation';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
       const data = await res.json();
      if (!res.ok) {
        toast.error((data.errors) ? data.errors.join(",") : data.message);
        throw new Error("Login failed từ server (handle login)");
      }
      localStorage.setItem("token", data.token);
      toast.success("Login successful!");
      router.push('/');
    } catch (err: any) {
      console.error("Login error:", err);
    }
  };

  return (
    <section className="py-32 w-full">
      <div className="flex flex-col items-center gap-4">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2"
        >
          <Image
            src="https://i.pinimg.com/736x/3c/63/23/3c6323694603badfccc90ac2c125b83b.jpg"
            alt="Shadcn UI Navbar"
            width={64}
            height={64}
            priority
            className="border-r-4 border-transparent rounded-full"
          />
          <span className="text-lg font-semibold tracking-tighter">
            AnhCongQuan
          </span>
        </Link>

        {/* Card Login */}
        <Card className="mx-auto w-full max-w-md">
          <CardHeader className="items-center">
            <CardTitle className="text-xl text-center">Login</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {/* Google Login */}
              <Button variant="outline" className="w-full">
                <Image
                  src="https://shadcnblocks.com/images/block/logos/google-icon.svg"
                  className="mr-2 size-4"
                  alt="Google"
                  width={16}
                  height={16}
                  priority
                />
                Sign in with Google
              </Button>

              {/* Divider */}
              <div className="flex items-center gap-4">
                <span className="h-px w-full bg-input"></span>
                <span className="text-xs text-muted-foreground">OR</span>
                <span className="h-px w-full bg-input"></span>
              </div>

              {/* Email input */}
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {/* Password input */}
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              {/* Login button */}
              <Button className="w-full cursor-pointer" onClick={handleLogin}>Login</Button>

              {/* Extra links */}
              <div className="flex justify-between text-sm text-muted-foreground">
                <Link href="#" className="hover:underline">
                  Forgot password?
                </Link>
                <Link href="#" className="hover:underline">
                  Sign up
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

    </section>
  );
};

export default Login;
