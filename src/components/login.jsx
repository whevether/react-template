import React from "react";
import {setCookie} from "utils/storage";
import { useNavigate } from "react-router";
const Login = () => {
  let navigate = useNavigate();
  const onLogin = () =>{
    //链式异常操作
    // console.log(props?.aaa);
    setCookie("token","test","");
    navigate("/");
  };
  return (
    <>
      <h3 style={{cursor: "pointer"}} onClick={onLogin}>登入</h3>
    </>
  );
};
export default Login;
