import React, { useContext, useState, useEffect } from "react";
import { CoinContext } from "../context/CoinContext";
import { Link } from 'react-router-dom'

const Home = () => {
  const { allCoin, currency } = useContext(CoinContext);
  const [displayCoin, setDisplayCoin] = useState([]);
  const [input, setInput] = useState('')

  const inputHandler = (event) => {    
    setInput(event.target.value)
    if(event.target.value === ""){
      setDisplayCoin(allCoin)
    }
  }

  const searchHandler = async (event) => {
    event.preventDefault()
    const filteredCoins = allCoin.filter((coin) => 
    coin.name.toLowerCase().includes(input.toLowerCase())
  )
  setDisplayCoin(filteredCoins)
  }

  useEffect(() => {
    setDisplayCoin(allCoin);
  }, [allCoin]);

  return (
    <div className="px-4 md:px-10 pb-20 text-white">

      {/* HERO */}
      <div className="max-w-xl mx-auto my-12 md:my-20 flex flex-col items-center text-center gap-6">

        <h1 className="text-2xl md:text-4xl font-semibold">
          Largest <br /> Crypto Marketplace
        </h1>

        <p className="text-gray-200 text-sm md:text-base">
          Welcome to the world's largest cryptocurrency marketplace.
        </p>

        {/* SEARCH */}
    <form onSubmit={searchHandler} className="w-full max-w-xl mx-auto">
      <div className="flex items-center bg-white rounded-full overflow-hidden shadow-md">

          <input
            type="text"
            value={input}
            onChange={inputHandler}
            list="coinlist"
            placeholder="Search Crypto..."
            className="flex-1 px-4 py-3 text-black outline-none text-sm"
          required/>

          <datalist id="coinlist">
            {allCoin.map((item,index) => (<option key={index} value={item.name}/>))}
          </datalist>

          <button
            type="submit"
            className="bg-green-600 px-5 py-3 text-white text-sm font-medium"
          >
            Search
          </button>

        </div>
    </form>

      </div>

      
      <div className="max-w-5xl mx-auto">

        <div className="hidden md:block rounded-xl bg-gradient-to-br from-emerald-700 via-teal-700 to-cyan-800 overflow-hidden">

          <div className="grid grid-cols-5 p-4 text-sm border-b border-green-400">
            <p>#</p>
            <p>Coin</p>
            <p>Price</p>
            <p className="text-center">24H</p>
            <p className="text-right">Market Cap</p>
          </div>

          {/* Rows */}
          {displayCoin.slice(0, 10).map((item, index) => (
            <Link to={`/coin/${item.id}`} key={index} className="grid grid-cols-5 p-4 text-sm border-b border-green-400 items-center">

              <p>{item.market_cap_rank}</p>

              <div className="flex items-center gap-2">
                <img className="w-8" src={item.image} alt="" />
                <p>{item.name}</p>
              </div>

              <p>{currency.symbol} {item.current_price.toLocaleString()}</p>

              <p className={`text-center ${
                item.price_change_percentage_24h > 0
                  ? "text-green-400"
                  : "text-red-400"
              }`}>
                {item.price_change_percentage_24h.toFixed(2)}%
              </p>

              <p className="text-right">
                {currency.symbol} {item.market_cap.toLocaleString()}
              </p>

            </Link>
          ))}
        </div>

        {/* MOBILE CARD VIEW */}
        <div className="md:hidden flex flex-col gap-4">

          {displayCoin.slice(0, 10).map((item, index) => (
            <Link
              to={`/coin/${item.id}`}
              key={index}
              className="bg-gradient-to-br from-emerald-700 via-teal-700 to-cyan-800 p-4 rounded-xl block"
            >
              <div className="flex items-center gap-3 mb-2">
                <img className="w-8" src={item.image} alt="" />
                <p className="font-semibold">{item.name}</p>
              </div>

              <div className="flex justify-between text-sm">
                <span>Price</span>
                <span>{currency.symbol} {item.current_price.toLocaleString()}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span>24H</span>
                <span className={
                  item.price_change_percentage_24h > 0
                    ? "text-green-400"
                    : "text-red-400"
                }>
                  {item.price_change_percentage_24h.toFixed(2)}%
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span>Market Cap</span>
                <span>{currency.symbol} {item.market_cap.toLocaleString()}</span>
              </div>

            </Link>
          ))}

        </div>

      </div>
    </div>
  );
};

export default Home;