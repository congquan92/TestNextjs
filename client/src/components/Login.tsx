import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import Link from "next/link";

const Login = () => {
  return (
    <section className="py-32">
      <div className="container">
        <div className="flex flex-col items-center gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2"
          >
            <Image
              src="https://i.pinimg.com/736x/3c/63/23/3c6323694603badfccc90ac2c125b83b.jpg"
              className="max-h-8"
              alt="Shadcn UI Navbar"
            />
            <span className="text-lg font-semibold tracking-tighter">
              NguyenCongQuan
            </span>
          </Link>

          {/* Card Login */}
          <Card className="mx-auto w-full max-w-md">
            <CardHeader className="items-center">
              <CardTitle className="text-xl">Login</CardTitle>
              <CardDescription>
                Enter your information to login
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {/* Google Login */}
                <Button variant="outline" className="w-full">
                  <Image
                    src="https://shadcnblocks.com/images/block/logos/google-icon.svg"
                    className="mr-2 size-4"
                    alt="Google"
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
                  />
                </div>

                {/* Password input */}
                <div className="grid gap-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" />
                </div>

                {/* Login button */}
                <Button className="w-full">Login</Button>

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
      </div>
    </section>
  );
};

export default Login;
