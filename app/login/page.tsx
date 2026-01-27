"use client";

import { FormEvent, useState } from "react";
import { login } from "../lib/auth";
import { useRouter } from "next/navigation";

function Page() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await login(email, password);
      console.log("login successfull")
      // router.push("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Email: </label>
        <input
          type="text"
          placeholder="abc@email.com"
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div>
        <label>Password: </label>
        <input type="text" placeholder="afdgha21356" onChange={(e) => setPassword(e.target.value)}/>
      </div>
      <button type="submit">Submit</button>
    </form>
  );
}

export default Page;
