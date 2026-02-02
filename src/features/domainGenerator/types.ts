export type DomainType = 'global' | 'local';

export type DomainResult = {
  type: DomainType;
  name: string;
}


export type BaseBrandDomainData  = {
  brandClean: string;
  brandWords: string[];
  globalZones: string[];
  localZones: string[];
};

export type ScenarioKey = 'singleWord' | 'twoWord' | 'containsCasino' | 'other';