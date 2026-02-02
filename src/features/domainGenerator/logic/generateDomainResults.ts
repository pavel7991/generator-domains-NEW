import type {DomainResult} from "../types.ts";
import {preprocessBaseData} from "./preprocessBaseData.ts";

const SPECIAL_ZONE_TLD = ['.bet', '.win', '.vegas', '.bingo'];


export const generateDomainResults = (
  brandClean: string,
  globalZonesStr: string,
  localZonesStr: string
): DomainResult[] => {

  const result: DomainResult[] = [];
  const { brandClean: brandName,
          brandWords,
          globalZones: globalZonesAll,
          localZones
  } = preprocessBaseData(brandClean, globalZonesStr, localZonesStr);

  const firstWord = brandWords[0];
  const secondWord = brandWords[1] || null;
  const thirdWord = brandWords[2] || null;


  // 1) Специальные зоны из глобальных доменов
  const specialZones = globalZonesAll.filter(tld => SPECIAL_ZONE_TLD.includes(tld));
  const brandSpecialZone  = specialZones.find(tld => brandName.endsWith(tld.replace('.', '')));

  if(brandSpecialZone) {
    const domainName = brandName.slice(0, -brandSpecialZone.length+1) + brandSpecialZone;
    result.push(globalDomain(domainName))
  }

  const nonSpecialGlobalZones  = globalZonesAll.filter(zone => !SPECIAL_ZONE_TLD.includes(zone));


  // 2) Проверка .casino в глобальных доменах
  const hasCasinoTLD = nonSpecialGlobalZones.includes('.casino');

  let globalZones = nonSpecialGlobalZones;
  if(hasCasinoTLD) {
    globalZones = nonSpecialGlobalZones.filter(item => item !== '.casino');
  }



  // пример: beton
  if(brandWords.length === 1) {
    if (hasCasinoTLD) result.push(globalDomain(`${brandName}.casino`));       // beton.casino
    result.push(...generateGlobalDomains(`${brandName}`, globalZones))        // beton.com
    result.push(...generateGlobalDomains(`${brandName}casino`, globalZones))  // betoncasino.com
    result.push(...generateGlobalDomains(`${brandName}-casino`, globalZones)) // beton-casino.com

    result.push(...generateLocalDomains(`${brandName}`, localZones))        // beton.uk
    result.push(...generateLocalDomains(`${brandName}casino`, localZones))  // betoncasino.uk
    result.push(...generateLocalDomains(`${brandName}-casino`, localZones)) // beton-casino.uk

    result.push(...generateGlobalDomains(`casino${brandName}`, globalZones))
    result.push(...generateGlobalDomains(`casino-${brandName}`, globalZones))

    result.push(...generateLocalDomains(`casino${brandName}`, localZones))
    result.push(...generateLocalDomains(`casino-${brandName}`, localZones))
  }

  // пример: beton casino
  if (brandWords.length === 2 && firstWord !== 'casino' && secondWord === 'casino') {
    if (hasCasinoTLD) result.push(globalDomain(`${firstWord}.casino`));       // beton.casino
    result.push(...generateGlobalDomains(`${firstWord}casino`, globalZones))  // betoncasino.com
    result.push(...generateGlobalDomains(`${firstWord}-casino`, globalZones)) // beton-casino.com

    result.push(...generateLocalDomains(`${firstWord}casino`, localZones))  // betoncasino.uk
    result.push(...generateLocalDomains(`${firstWord}-casino`, localZones)) // beton-casino.uk

    result.push(...generateGlobalDomains(`casino${firstWord}`, globalZones))  // betoncasino.com
    result.push(...generateGlobalDomains(`casino-${firstWord}`, globalZones))  // casino-beton.com

    result.push(...generateLocalDomains(`casino${firstWord}`, localZones))  // betoncasino.uk
    result.push(...generateLocalDomains(`casino-${firstWord}`, localZones))  // casino-beton.uk
  }

  // пример: sloto king
  if (brandWords.length === 2 && firstWord !== 'casino' && secondWord !== 'casino') {
    if (hasCasinoTLD) {
      result.push(globalDomain(`${firstWord}${secondWord}.casino`));  // slotoking.casino
      result.push(globalDomain(`${firstWord}-${secondWord}.casino`));  // slotoking.casino
    }
    result.push(...generateGlobalDomains(`${firstWord}${secondWord}`, globalZones))  // slotoking.com
    result.push(...generateGlobalDomains(`${firstWord}-${secondWord}`, globalZones))  // sloto-king.com
    result.push(...generateGlobalDomains(`${firstWord}${secondWord}casino`, globalZones))  // slotokingcasino.com
    result.push(...generateGlobalDomains(`${firstWord}${secondWord}-casino`, globalZones))  // slotoking-casino.com

    result.push(...generateLocalDomains(`${firstWord}${secondWord}`, localZones))  // slotoking.uk
    result.push(...generateLocalDomains(`${firstWord}-${secondWord}`, localZones))  // sloto-king.uk
    result.push(...generateLocalDomains(`${firstWord}${secondWord}casino`, localZones))  // slotokingcasino.uk
    result.push(...generateLocalDomains(`${firstWord}${secondWord}-casino`, localZones))  // slotoking-casino.uk

    result.push(...generateGlobalDomains(`casino${firstWord}${secondWord}`, globalZones))  // casinoslotoking.com
    result.push(...generateGlobalDomains(`casino-${firstWord}${secondWord}`, globalZones))  // casino-slotoking.com
    result.push(...generateLocalDomains(`casino${firstWord}${secondWord}`, localZones))  // casinoslotoking.uk
    result.push(...generateLocalDomains(`casino-${firstWord}${secondWord}`, localZones))  // casino-slotoking.uk
  }

  // пример: casino joker
  if (brandWords.length === 2 && firstWord === 'casino' && secondWord !== 'casino') {
    result.push(...generateGlobalDomains(`${firstWord}${secondWord}`, globalZones))   // casinojoker.com
    result.push(...generateGlobalDomains(`${firstWord}-${secondWord}`, globalZones))  // casino-joker.com
    result.push(...generateLocalDomains(`${firstWord}${secondWord}`, localZones))     // casinojoker.uk
    result.push(...generateLocalDomains(`${firstWord}-${secondWord}`, localZones))    // casino-joker.uk

    result.push(...generateGlobalDomains(`${secondWord}${firstWord}`, globalZones))   // jokercasino.com
    result.push(...generateGlobalDomains(`${secondWord}-${firstWord}`, globalZones))  // joker-casino.com
    result.push(...generateLocalDomains(`${secondWord}${firstWord}`, localZones))     // jokercasino.uk
    result.push(...generateLocalDomains(`${secondWord}-${firstWord}`, localZones))    // joker-casino.uk
  }

  // пример: sloto king casino
  if(brandWords.length === 3 && firstWord !== 'casino' && secondWord !== 'casino' &&  thirdWord === 'casino') {
    if (hasCasinoTLD) {
      result.push(globalDomain(`${firstWord}${secondWord}.casino`));       // slotoking.casino
      result.push(globalDomain(`${firstWord}-${secondWord}.casino`));      // sloto-king.casino
    }
    result.push(...generateGlobalDomains(`${firstWord}${secondWord}casino`, globalZones))  // slotokingcasino.com
    result.push(...generateGlobalDomains(`${firstWord}${secondWord}-casino`, globalZones)) // slotoking-casino.com

    result.push(...generateLocalDomains(`${firstWord}${secondWord}casino`, localZones))  // slotokingcasino.uk
    result.push(...generateLocalDomains(`${firstWord}${secondWord}-casino`, localZones)) // slotoking-casino.uk

    result.push(...generateGlobalDomains(`casino${firstWord}${secondWord}`, globalZones))  // casinoslotoking.com
    result.push(...generateGlobalDomains(`casino-${firstWord}${secondWord}`, globalZones)) // casino-slotoking.com

    result.push(...generateLocalDomains(`casino${firstWord}${secondWord}`, localZones))  // casinoslotoking.uk
    result.push(...generateLocalDomains(`casino-${firstWord}${secondWord}`, localZones)) // casino-slotoking.uk

  }




  return result
}




const globalDomain = (name: string) : DomainResult => {
  return {
    type: 'global',
    name: name.replace(/\s/g, '')
  }
}


const generateGlobalDomains = (
  baseName: string,
  globalZones: string[]
): DomainResult[] => {
  return globalZones.map(zone => ({
    type: 'global',
    name: `${baseName}${zone}`.replace(/\s/g, '')
  }));
};


const generateLocalDomains = (
  baseName: string,
  globalZones: string[]
): DomainResult[] => {
  return globalZones.map(zone => ({
    type: 'local',
    name: `${baseName}${zone}`.replace(/\s/g, '')
  }));
};