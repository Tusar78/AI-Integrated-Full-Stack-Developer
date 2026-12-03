import React, { use } from "react";
import { Bar, BarChart, CartesianGrid, Legend, Tooltip, XAxis, YAxis } from "recharts";

const Chart = ({ rawData }) => {
  const marksDataRes = use(rawData);
  const marksData = marksDataRes.data;

  const marksChartData = marksData.map((stdData) => {
    const student = {
      id: stdData.id,
      name: stdData.name,
      math: stdData.math,
      ict: stdData.ict,
    };

    const avg = (stdData.math + stdData.ict) / 2;
    student.avg = avg;

    return student;
  });

  console.log(marksChartData);

  return (
    <div>
      <BarChart
        style={{ width: "500px", height: "300px" }}
        data={marksChartData}
      >
        <CartesianGrid />
        <XAxis dataKey="name" />
        <YAxis width="auto" />
        <Tooltip />
        <Legend />
        <Bar dataKey="ict" fill={"red"} radius={[10, 10, 0, 0]} />
        <Bar dataKey="avg" fill={"green"} radius={[10, 10, 0, 0]} />
      </BarChart>
    </div>
  );
};

export default Chart;
