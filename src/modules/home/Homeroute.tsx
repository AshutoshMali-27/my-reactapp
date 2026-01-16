import react, { Children } from "react";
import HomePage from "./HomePage";

import { Route } from "react-router-dom";
import Employee from "../employee/pages/Employee";
import ReciptEntrypage from "../reciptEntry/pages/ReciptEntrypage";
import ClientSummarypage from "../clientJourney/pages/ClientSummarypage";
import Dashboardpage from "../Dashboard/pages/Dashboardpage";
import UserMaster from "../Masters/UserMaster/UserMaster";

const homeRoute = {
  path: "/home",
  Element: <HomePage />,
  Children: [
    {
      path: "",
      element: <Dashboardpage />,
    },
    {
      path: "usermaster",
      element: <UserMaster />,
    },
    {
      path: "employee",
      element: <Employee />,
    },
    {
      path: "reciptentry",
      element: <ReciptEntrypage />,
    },
    {
      path: "ClientSummary",
      element: <ClientSummarypage />,
    },
  ],
};

export default homeRoute;
