import type {BaseBrandDomainData } from "../types.ts";
import {normalizeWhitespace} from "../utils/normalizeWhitespace.ts";

export const preprocessBaseData = (
  brandName: string,
  globalZonesStr: string,
  localZonesStr: string
) : BaseBrandDomainData  => {

  const brandClean = normalizeWhitespace(brandName).toLowerCase()

  const brandWords = brandClean.split(' ')
  const globalZones = normalizeWhitespace(globalZonesStr.toLowerCase()).split(' ')
  const localZones = normalizeWhitespace(localZonesStr.toLowerCase()).split(' ')

  return {
    brandClean,
    brandWords,
    globalZones,
    localZones
  }
}