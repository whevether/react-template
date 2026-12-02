import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetch_data } from "store/actions/fetch";
import { usePageTitle } from "utils/head";
import "../style/home.scss";

export default function Home() {
  usePageTitle("主页");
  const [count, setCount] = useState(0);
  const [requestFailed, setRequestFailed] = useState(false);
  const data = useSelector((state) => state.home.data);
  const dispatch = useDispatch();

  async function loadData() {
    setRequestFailed(false);
    try {
      await dispatch(fetch_data());
    } catch {
      setRequestFailed(true);
    }
  }

  return (
    <>
      <h2 onClick={loadData}>主页</h2>
      <h5 style={{ cursor: "pointer" }} onClick={() => setCount((value) => value + 1)}>
        react hook <span style={{ color: "green" }}>{count}</span>
      </h5>
      {data === null ? "点击主页文字获取数据" : (
        <div className="content">
          <h6 style={{ color: "red" }}>appkey: {JSON.stringify(data)}</h6>
        </div>
      )}
      {requestFailed && <p role="alert">请求失败，请重试。</p>}
    </>
  );
}
