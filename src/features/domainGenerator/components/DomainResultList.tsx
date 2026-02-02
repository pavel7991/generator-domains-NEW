import DomainResultItem from "./DomainResultItem.tsx";
import type {DomainResult} from "../types.ts";

type Props = {
  results: DomainResult[]
}

const DomainResultList = ({results} : Props) => {

  if (results.length === 0) {
    return (
      <div className="text-sm text-neutral-500">Нет результатов</div>
    )
  }

  return (
    <div>
      {results.map((result, index) => (
        <DomainResultItem key={`${index}-${result.name}`} result={result}/>
      ))}
    </div>
  )
}
export default DomainResultList
