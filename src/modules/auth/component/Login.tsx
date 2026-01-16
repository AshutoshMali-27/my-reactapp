import { Button, Card, Checkbox, Label, TextInput } from "flowbite-react";
import React, { useState } from "react";
import loginImage from "../../../assets/images/hrphase1-logo.png";
import { useAppDispatch, useAppSelector } from "../../../app/hook";
import { Navigate } from "react-router-dom";
import { loginThunk } from "../authslice";

export default function Login() {
  const dispatch = useAppDispatch();

  const { token, loading, error } = useAppSelector((s) => s.auth);
  const [form, setform] = useState({ UserName: "", PassWord: "" });
  if (token) {
    return <Navigate to="/home" replace />;
  }

  const submitClick = (e) => {
    e.preventDefault();
    if (!form.UserName?.trim()) {
      return;
    }
    if (!form.PassWord?.trim()) {
      return;
    }
    dispatch(loginThunk(form));
  };

  return (
    <>
      <Card className="w-full max-w-sm">
        <div className="flex justify-center">
          <img
            src={loginImage}
            alt="Login"
            className="h-40 w-40 object-contain"
          />
        </div>

        <form className="flex flex-col gap-4" onSubmit={submitClick}>
          <div>
            <Label htmlFor="username" className="mb-2 block">
              Email or Username
            </Label>
            <TextInput
              id="username"
              type="text"
              name="username"
              placeholder="username"
              required
              onChange={(e) => setform({ ...form, UserName: e.target.value })}
            />
          </div>

          <div>
            <Label htmlFor="password" className="mb-2 block">
              Password
            </Label>
            <TextInput
              id="password"
              type="password"
              name="passowrd"
              placeholder="password"
              required
              onChange={(e) => setform({ ...form, PassWord: e.target.value })}
            />
          </div>

          <div className="flex items-center gap-2">
            <Checkbox id="remember" />
            <Label htmlFor="remember">Remember me</Label>
          </div>

          <div className="flex justify-end gap-2">
            <Label className="mb-2 block"> Forget-password </Label>
          </div>
          <Button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </Button>
          {error && <p>{error}</p>}
        </form>
      </Card>
    </>
  );
}
