import React from "react";
import {Outlet} from "react-router";
// 登入页布局

const RootLayout = () => {
  return (
    <div className="root-layout" >
      {/* 路由占位符  */}
      <Outlet />
    </div>
  );
};
export default RootLayout;
