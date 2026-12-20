import { useState } from "react";
import Calculator from "./components/Calculator";
import Header from "./components/Header";
import ResultsList from "./components/ResultsList";

function App() {
  
  const [investments, setInvestments] = useState({
    initialInvestment: 0,
    annualInvestment: 0,
    expectedReturn: 0,
    duration: 0,
  });
  
  console.log(investments)

  function handleChange(inputIdentifier, newValue) {
    setInvestments((prevInvestments) => ({
      ...prevInvestments,
      [inputIdentifier]: +newValue, // or Number(newValue)
    }));
  }

  return (
    <>
      <Header />

      <Calculator handleChange={handleChange}/>
      <ResultsList investments={investments}/>
    </>
  );
}

export default App;
