import React from "react";
import "./Dashboard.css";
import LeftPanel from "./LeftPanel";
import Topbar from "./Topbar";
import RightPanel from "./RightPanel";

const Dashboard = () => {
  return (
    <div className="main">
      <div className="top">
        <Topbar />
      </div>
      <div className="dashboard">
        <LeftPanel />
        <RightPanel />
      </div>
    </div>
  );
};

export default Dashboard;
