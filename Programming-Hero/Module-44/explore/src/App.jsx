import "./App.css";
import { BarChart } from "recharts";
import Chart from "./Chart/Chart";
import { Suspense } from "react";
import axios from 'axios'

const App = () => {
  const rawData = axios.get('marks.json')
  return (
    <div>
      <BarChart style={{ width: "100%", height: "100%" }}></BarChart>

      <Suspense
        fallback={<span className="loading loading-infinity loading-xs"></span>}
      >
        <Chart rawData={rawData} />

      </Suspense>
    </div>
  );
};

export default App;
