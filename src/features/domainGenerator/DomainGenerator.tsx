import {useRef, useState} from "react";
import {toast} from "react-toastify";
import Button from "../../shared/ui/Button.tsx";
import Textarea from "../../shared/ui/Textarea.tsx";
import {generateDomainResults} from "./logic/generateDomainResults.ts";
import {normalizeWhitespace} from "./utils/normalizeWhitespace.ts";
import DomainResultList from "./components/DomainResultList.tsx";
import type {DomainResult} from "./types.ts";
import BrandInput from "./components/BrandInput.tsx";
import type { KeyboardEvent } from "react";


const DomainGenerator = () => {
  const [brandName, setBrandName] = useState<string>('')
  const [globalDomains, setGlobalDomains] = useState<string>('')
  const [localDomains, setLocalDomains] = useState<string>('')
  const [results, setResults] = useState<DomainResult[]>([])

  const brandInputRef = useRef<HTMLInputElement>(null);
  const globalDomainsRef  = useRef<HTMLTextAreaElement>(null);
  const localDomainsRef  = useRef<HTMLTextAreaElement>(null);
  
  const handleGenerateDomain = () => {
    if (!brandName.trim()) {
      toast.error("Введите название бренда");
      brandInputRef.current?.focus();
      return  handleClear()
    }

    if (!globalDomains.trim()) {
      toast.error("Введите глобальные доменные зоны");
      globalDomainsRef.current?.focus();
      return;
    }

    if (!localDomains.trim()) {
      toast.error("Введите локальные доменные зоны");
      localDomainsRef.current?.focus();
      return;
    }


    const domainResults = generateDomainResults(brandName, globalDomains, localDomains);
    setResults(domainResults)
    toast.success(`Сгенерировано доменов: ${domainResults.length}`);
  }
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleGenerateDomain();
    }
  };
  const handleClear = () => setResults([])

  const handleCopyAll = async () => {
    if (!results.length) {
      toast.info("Нет доменов для копирования");
      return;
    }
    const textToCopy = results.map(item => item.name).join('\n');
    try {
      await navigator.clipboard.writeText(textToCopy);
      toast.success("Домены скопированы в буфер обмена");
    } catch {
      toast.error("Ошибка при копировании доменов");
    }
  };

  return (
    <div className='max-w-6xl mx-auto'>
      <div className="wrapper flex items-center gap-3 w-full ">
        <div className="flex-1">
          <BrandInput
            ref={brandInputRef}
            value={brandName}
            onChange={setBrandName}
            onKeyDown={handleKeyDown}
          />
        </div>

        <Button text="Запуск подбора" onClick={handleGenerateDomain}  className="btn-primary" />
        <Button text="Очистить" onClick={handleClear} className="btn-secondary" />
      </div>

      <div className="wrapper grid grid-cols-2 gap-x-6 my-5">
        <div className="space-y-2">
          <label className="label">
            Глобальные домены
          </label>
          <Textarea
            ref={globalDomainsRef}
            placeholder='.casino .bet .com .org .net .io .win .vegas .bingo'
            value={globalDomains}
            onChange={(e) => setGlobalDomains(e.target.value)}
            onBlur={(e) => setGlobalDomains(normalizeWhitespace(e.target.value))}
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-300">
            Локальные + Псевдо-локальные домены
          </label>
          <Textarea
            ref={localDomainsRef}
            placeholder='.uk .co.uk .org.uk .me.uk .gb.net .uk.com .uk.net'
            value={localDomains}
            onChange={(e) => setLocalDomains(e.target.value)}
            onBlur={(e) => setLocalDomains(normalizeWhitespace(e.target.value))}
          />
        </div>
      </div>

      <div className="wrapper">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-white">
            Результаты подбора доменов
            <span className="text-blue-400 ml-2">({results.length})</span>
          </h2>

          <Button
            text="Копировать всё"
            onClick={handleCopyAll}
            className="btn-secondary"
          />
        </div>


        <DomainResultList results={results} />
      </div>
    </div>
  )
}
export default DomainGenerator
