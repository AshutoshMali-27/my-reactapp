import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../app/store";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import authroute from "../modules/auth/authroute";
import homeRoute from "../modules/home/Homeroute";

export default function Approuter() {
  const token = useSelector((s: RootState) => s.auth.token);

  return (
    <BrowserRouter>
      <Routes>
        <Route path={homeRoute.path} element={homeRoute.Element}>
          {homeRoute.Children.map((child) => (
            <Route key={child.path} path={child.path} element={child.element} />
          ))}
        </Route>

        {/* {authroute.map((route) => (
          <Route key={route.path} path={route.path} element={route.element} />
        ))}

        {token ? (
          <Route path={homeRoute.path} element={homeRoute.Element}>
            {homeRoute.Children.map((child) => (
              <Route
                key={child.path}
                path={child.path}
                element={child.element}
              />
            ))}
          </Route>
        ) : (
          <Route path="*" element={<Navigate to="/login" />} />
        )} */}
      </Routes>
    </BrowserRouter>
  );
}
