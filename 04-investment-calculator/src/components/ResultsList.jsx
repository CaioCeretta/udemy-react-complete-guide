import { calculateInvestmentResults } from "../util/investment";

export default function ResultsList({investments}) {

  console.log(calculateInvestmentResults(investments))

  return (
    <p>Nhif</p>
  );
}
