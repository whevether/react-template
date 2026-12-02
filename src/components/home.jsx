import React from "react";
import { useHomeData } from "store/hooks/useHomeData";
import { useAppStore } from "store/useAppStore";
import { usePageTitle } from "utils/head";
import "../style/home.scss";

export default function Home() {
  usePageTitle("主页");
  const { data = null, isError, refetch } = useHomeData();
  const count = useAppStore((state) => state.count);
  const increment = useAppStore((state) => state.increment);

  return (
    <>
      <h2 onClick={() => refetch()}>主页</h2>
      <h5 style={{ cursor: "pointer" }} onClick={increment}>
        react hook <span style={{ color: "green" }}>{count}</span>
      </h5>
      {data === null ? "点击主页文字获取数据" : (
        <div className="content">
          <h6 style={{ color: "red" }}>appkey: {JSON.stringify(data)}</h6>
        </div>
      )}
      {isError && <p role="alert">请求失败，请重试。</p>}
    </>
  );
}
