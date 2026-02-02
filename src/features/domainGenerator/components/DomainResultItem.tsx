import type {DomainResult} from "../types.ts";

type Props = {
  result: DomainResult;
}


const DomainResultItem = ({result} : Props) => {
  return (
    <div className="flex items-center px-4 py-4
  odd:bg-slate-500/40 even:bg-slate-600/40 hover:bg-slate-700/60
  border-b border-slate-700/30 last:border-b-0">

      {/* Тип — фиксированная ширина */}
      <span
        className={`text-[10px] font-normal font-mono tracking-wider
      px-2 py-0.5 rounded-full
      border shadow-sm select-none
      w-16 flex-shrink-0 text-center

      ${
          result.type === 'local'
            ? 'bg-sky-500/20 text-sky-300 border-sky-500/30 shadow-sky-500/10'
            : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30 shadow-emerald-500/10'
        }
    `}
      >
    {result.type}
  </span>

      {/* Имя — занимает всё остальное */}
      <span className="ml-4 text-sm tracking-wide">
    {result.name}
  </span>
    </div>
  )
}
export default DomainResultItem
