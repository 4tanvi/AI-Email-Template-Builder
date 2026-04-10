import React from "react";
import { Button } from "../ui/button";
import Image from "next/image";
import SignInButton from "./SignInButton";

function Hero() {
  return (
    <section className="px-10 md:px-28 lg:px-44 xl:px-56 flex flex-col items-center mt-24">
      <h1 className="font-extrabold text-5xl text-center">
        AI-Powered <span className="text-primary">Email Templates</span>
      </h1>
      <p className="text-center mt-4 max-w-2xl">
        Longing to impress clients with AI-powered emails but don't have enough time to build them on your own? Use our ready-made templates with AI-generated imagery and copy — save time on email production with us.
      </p>
      <div className="flex gap-5 mt-6">
        <Button>Try Demo</Button>
        <SignInButton />
      </div>
      <div className="mt-12 w-full max-w-5xl">
        <Image 
          src="/landing.png" 
          alt="Landing page illustration showing AI-powered emails" 
          width={1000} 
          height={800} 
          className="rounded-xl w-full h-auto" 
          priority 
        />
      </div>
    </section>
  );
}

export default Hero;


