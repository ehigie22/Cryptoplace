import React, { useEffect, useState } from 'react'
import Chart from 'react-google-charts'

const LineChart = ({ historicalData }) => {

  const [data, setData] = useState([["Date", "Prices"]])

  useEffect(() => {
    if (!historicalData || !historicalData.prices) return

    let dataCopy = [["Date", "Prices"]]

    historicalData.prices.forEach((item, index) => {
      if (index % 10 !== 0) return

      dataCopy.push([
        new Date(item[0]).toLocaleDateString("en-US", {
          day: "numeric",
          month: "short",
        }),
        item[1]
      ])
    })

    setData(dataCopy)
  }, [historicalData])


  const options = {
    hAxis: {
      textStyle: { color: "#ccc" },
    },
    vAxis: {
      textStyle: { color: "#ccc" },
    },
    legend: { position: "none" },
    chartArea: {
      width: "85%",
      height: "70%",
    },
  }


  return (
    <div className="w-full h-[300px]">
      <Chart
        chartType="LineChart"
        data={data}
        options={options}
        width="100%"
        height="100%"
      />
    </div>
  )
}

export default LineChart