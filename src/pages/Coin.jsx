import React, { useState, useContext, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { CoinContext } from '../context/CoinContext'
import LineChart from '../components/LineChart'

const Coin = () => {

  const { coinId } = useParams()
  const [coinData, setCoinData] = useState(null)
  const [historicalData, setHistoricalData] = useState(null)
  const { currency } = useContext(CoinContext)

  
  const fetchCoinData = async () => {
    try {
      const res = await fetch(
          `https://api.coingecko.com/api/v3/coins/${coinId}`
            )
      const data = await res.json()
      setCoinData(data)
    } catch (err) {
      console.error(err)
    }
  }

  
  const fetchHistoricalData = async () => {
    try {
      const res = await fetch(
          `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=${currency.name}&days=7`
            )
      const data = await res.json()
      setHistoricalData(data)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    if (coinId) {
      fetchCoinData()
      fetchHistoricalData()
    }
  }, [coinId, currency])


  if (!coinData || !coinData.image || !historicalData) {
    return (
      <div className='self-center min-h-[80vh] flex items-center justify-center'>
        <div className='w-[65px] h-[65px] border-[5px] border-[#bdbdbd] border-t-[#4500c6] rounded-full animate-spin'></div>
      </div>
    )
  }

  return (
  <div className="px-5 text-white">

    {/* Header */}
    <div className="flex flex-col items-center gap-5 mx-auto my-[100px] mb-[50px]">
      <img className="max-w-[100px]" src={coinData.image.large} alt="" />

      <p>
        <b className="text-[44px] font-medium">
          {coinData.name} ({coinData.symbol.toUpperCase()})
        </b>
      </p>
    </div>

    {/* Chart */}
    <div className="max-w-[600px] mx-auto mb-10">
      <LineChart historicalData={historicalData} />
    </div>

    <div className="max-w-[600px] mx-auto mt-[200px] flex flex-col">
      <ul className="py-[10px] border-b border-green-400">

        <li className="flex justify-between py-[10px] border-b border-green-400">
          <span>Crypto Market Rank</span>
          <span>{coinData.market_cap_rank}</span>
        </li>

        <li className="flex justify-between py-[10px] border-b border-green-400">
          <span>Current Price</span>
          <span>
            {currency.symbol} {coinData.market_data.current_price[currency.name].toLocaleString()}
          </span>
        </li>

        <li className="flex justify-between py-[10px] border-b border-green-400">
          <span>Market Cap</span>
          <span>
            {currency.symbol} {coinData.market_data.market_cap[currency.name].toLocaleString()}
          </span>
        </li>

        <li className="flex justify-between py-[10px] border-b border-[#5f5d5f]">
          <span>24 Hour High</span>
          <span>
            {currency.symbol} {coinData.market_data.high_24h[currency.name].toLocaleString()}
          </span>
        </li>

      </ul>
    </div>

  </div>
)
}

export default Coin