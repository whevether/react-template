import React from "react";
import { usePageTitle } from "utils/head";
import { useNavigate } from "react-router";
  
const RedBull = () =>{
    usePageTitle("红牛");
    let navigate = useNavigate();
    const handBack = ()=>{
        // 这两个的效果是一样的;
        navigate(-1);
        // props.history.goBack();
    };
    const handPush = ()=>{
        navigate("/snacks/one");
    };
    return(
        <div className="honeniu">
            <h2 onClick={handBack}>点击返回上一页</h2>
            <span onClick={handPush}>点击跳转到子路由</span>
        </div>
    );
};
export default RedBull;
