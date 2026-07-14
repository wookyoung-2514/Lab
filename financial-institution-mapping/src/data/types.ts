export type CountryCode = 'KR' | 'JP' | 'TW';

export type GroupId =
  | 'broker'
  | 'exchange'
  | 'depository'
  | 'clearing'
  | 'centralbank'
  | 'regulator'
  | 'kyc'
  | 'assoc'
  | 'depositInsurance'
  | 'itInfra'
  | 'globalCustodian';

export type Category =
  | '증권사'
  | '거래소'
  | '예탁결제기관'
  | '결제기관'
  | '중앙은행'
  | '감독기관'
  | 'KYC/AML기관'
  | '협회'
  | '예금보험기관'
  | 'IT인프라'
  | '해외기관';

export type FlowTag = 'hierarchy' | 'settlement' | 'kyc' | 'overseas';

export interface Institution {
  id: string;
  groupId: GroupId;
  country: CountryCode;
  category: Category;
  nameKr: string;
  nameEn: string;
  nameLocal: string;
  roleDescription: string;
  roleTags: string[];
  isCore: boolean;
  isCenter: boolean;
}

export interface Relationship {
  id: string;
  source: string;
  target: string;
  label: string;
  direction: 'uni' | 'bi';
  flows: FlowTag[];
}

export const COUNTRY_META: Record<CountryCode, { flag: string; label: string }> = {
  KR: { flag: '🇰🇷', label: '한국' },
  JP: { flag: '🇯🇵', label: '일본' },
  TW: { flag: '🇹🇼', label: '대만' },
};
