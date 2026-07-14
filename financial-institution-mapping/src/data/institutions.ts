import type { Category, CountryCode, FlowTag, GroupId, Institution, Relationship } from './types';

interface SeedEntry {
  id: string;
  nameKr: string;
  nameEn: string;
  nameLocal: string;
  roleDescription: string;
  roleTags: string[];
}

interface CountrySeed {
  country: CountryCode;
  broker: SeedEntry;
  exchange: SeedEntry;
  depository: SeedEntry;
  clearing: SeedEntry;
  centralbank: SeedEntry;
  regulator: SeedEntry;
  kyc: SeedEntry;
  assoc: SeedEntry;
  depositInsurance: SeedEntry;
  itInfra: SeedEntry;
  globalCustodian: SeedEntry;
}

const CATEGORIES: Record<GroupId, Category> = {
  broker: '증권사',
  exchange: '거래소',
  depository: '예탁결제기관',
  clearing: '결제기관',
  centralbank: '중앙은행',
  regulator: '감독기관',
  kyc: 'KYC/AML기관',
  assoc: '협회',
  depositInsurance: '예금보험기관',
  itInfra: 'IT인프라',
  globalCustodian: '해외기관',
};

const SEEDS: CountrySeed[] = [
  {
    country: 'KR',
    broker: {
      id: 'broker-kr',
      nameKr: '토스증권',
      nameEn: 'Toss Securities KR',
      nameLocal: '토스증권',
      roleDescription: '개인 투자자 대상 국내·해외 주식 거래 서비스를 제공하는 증권사. 각 연계기관을 통해 주문 체결, 예탁, 자금 이동, 규제 준수를 수행한다.',
      roleTags: ['주식거래', '증권중개', '고객자산관리'],
    },
    exchange: {
      id: 'krx',
      nameKr: '한국거래소',
      nameEn: 'Korea Exchange',
      nameLocal: 'KRX',
      roleDescription: '국내 유가증권·코스닥·파생상품 시장을 운영하며 매매 체결과 시장 감시를 담당하는 거래소.',
      roleTags: ['주식거래', '시장운영', '시세제공'],
    },
    depository: {
      id: 'ksd',
      nameKr: '한국예탁결제원',
      nameEn: 'Korea Securities Depository',
      nameLocal: 'KSD',
      roleDescription: '상장 증권의 중앙예탁 및 매매 체결 후 증권 인도를 처리하는 중앙예탁결제기관(CCP 청산 연계).',
      roleTags: ['예탁', 'CCP청산', '증권결제'],
    },
    clearing: {
      id: 'kftc',
      nameKr: '금융결제원',
      nameEn: 'Korea Financial Telecommunications & Clearings Institute',
      nameLocal: 'KFTC',
      roleDescription: '은행 간 자금 이체와 지급결제망을 운영하여 증권대금 결제가 실시간으로 이루어지도록 중계하는 기관.',
      roleTags: ['자금이체', '지급결제망', '실시간송금'],
    },
    centralbank: {
      id: 'bok',
      nameKr: '한국은행',
      nameEn: 'Bank of Korea',
      nameLocal: 'BOK',
      roleDescription: '중앙은행으로서 지급결제제도를 감시하고 은행 간 최종 결제가 이루어지는 한은금융망(BOK-Wire+)을 운영한다.',
      roleTags: ['지급결제감시', '통화정책', '최종결제'],
    },
    regulator: {
      id: 'fsc-kr',
      nameKr: '금융위원회',
      nameEn: 'Financial Services Commission',
      nameLocal: 'FSC',
      roleDescription: '금융투자업 인가·등록과 금융시장 전반의 정책 및 감독을 총괄하는 정부기관.',
      roleTags: ['인가/등록', '시장감독', '건전성감독'],
    },
    kyc: {
      id: 'kofiu',
      nameKr: '금융정보분석원',
      nameEn: 'Korea Financial Intelligence Unit',
      nameLocal: 'KoFIU',
      roleDescription: '의심거래 및 고액현금거래를 분석하여 자금세탁을 방지하는 KYC/AML 총괄 기관.',
      roleTags: ['KYC/AML', '의심거래보고', '자금세탁방지'],
    },
    assoc: {
      id: 'kofia',
      nameKr: '금융투자협회',
      nameEn: 'Korea Financial Investment Association',
      nameLocal: 'KOFIA',
      roleDescription: '금융투자업계의 자율규제와 표준약관, 영업행위 규범을 관리하는 업계 협회.',
      roleTags: ['자율규제', '회원사관리', '업계표준'],
    },
    depositInsurance: {
      id: 'kdic',
      nameKr: '예금보험공사',
      nameEn: 'Korea Deposit Insurance Corporation',
      nameLocal: 'KDIC',
      roleDescription: '금융회사 부실 시 예금자를 보호하기 위해 예보료를 징수하고 보험금을 지급하는 기관.',
      roleTags: ['예금자보호', '예보료징수'],
    },
    itInfra: {
      id: 'koscom',
      nameKr: '코스콤',
      nameEn: 'Koscom',
      nameLocal: '코스콤',
      roleDescription: '증권거래소 시세 데이터와 증권사 매매 시스템을 연동하는 금융 IT 인프라 전문 기업.',
      roleTags: ['시세데이터', 'IT인프라', '시스템연동'],
    },
    globalCustodian: {
      id: 'euroclear-kr',
      nameKr: '유로클리어',
      nameEn: 'Euroclear',
      nameLocal: 'Euroclear',
      roleDescription: '해외주식 매매 체결 후 국제 예탁·정산을 처리하는 글로벌 중앙예탁결제기구.',
      roleTags: ['해외예탁', '국제결제', '크로스보더정산'],
    },
  },
  {
    country: 'JP',
    broker: {
      id: 'broker-jp',
      nameKr: '토스증권 JP',
      nameEn: 'Toss Securities JP',
      nameLocal: 'トス証券',
      roleDescription: '일본 개인 투자자 대상 주식 거래 서비스를 제공하는 증권사. 각 연계기관을 통해 주문 체결, 예탁, 자금 이동, 규제 준수를 수행한다.',
      roleTags: ['주식거래', '증권중개', '고객자산관리'],
    },
    exchange: {
      id: 'jpx',
      nameKr: '일본거래소그룹',
      nameEn: 'Japan Exchange Group',
      nameLocal: 'JPX',
      roleDescription: '도쿄증권거래소를 포함한 일본 현물·파생상품 시장을 운영하는 거래소 그룹.',
      roleTags: ['주식거래', '시장운영', '시세제공'],
    },
    depository: {
      id: 'jasdec',
      nameKr: '일본증권예탁원',
      nameEn: 'Japan Securities Depository Center',
      nameLocal: 'JASDEC',
      roleDescription: '상장 증권의 중앙예탁과 매매 체결 후 증권 인도를 처리하는 일본의 중앙예탁결제기관.',
      roleTags: ['예탁', 'CCP청산', '증권결제'],
    },
    clearing: {
      id: 'zengin',
      nameKr: '전국은행데이터통신시스템',
      nameEn: 'Zengin System',
      nameLocal: '全銀システム',
      roleDescription: '일본 은행 간 자금 이체를 처리하는 지급결제망으로 증권대금 결제 중계 역할을 한다.',
      roleTags: ['자금이체', '지급결제망', '실시간송금'],
    },
    centralbank: {
      id: 'boj',
      nameKr: '일본은행',
      nameEn: 'Bank of Japan',
      nameLocal: 'BOJ',
      roleDescription: '중앙은행으로서 지급결제제도를 감시하고 일은넷(BOJ-NET)을 통해 최종 결제를 수행한다.',
      roleTags: ['지급결제감시', '통화정책', '최종결제'],
    },
    regulator: {
      id: 'fsa-jp',
      nameKr: '금융청',
      nameEn: 'Financial Services Agency',
      nameLocal: 'FSA',
      roleDescription: '금융투자업 인가·등록과 금융시장 전반의 정책 및 감독을 총괄하는 일본 정부기관.',
      roleTags: ['인가/등록', '시장감독', '건전성감독'],
    },
    kyc: {
      id: 'jafic',
      nameKr: '범죄수익이전방지대책실',
      nameEn: 'Japan Financial Intelligence Center',
      nameLocal: 'JAFIC',
      roleDescription: '의심거래보고를 분석하여 자금세탁 및 범죄수익 이전을 방지하는 일본의 KYC/AML 총괄 기관.',
      roleTags: ['KYC/AML', '의심거래보고', '자금세탁방지'],
    },
    assoc: {
      id: 'jsda',
      nameKr: '일본증권업협회',
      nameEn: 'Japan Securities Dealers Association',
      nameLocal: 'JSDA',
      roleDescription: '증권업계의 자율규제와 영업행위 규범을 관리하는 일본의 업계 협회.',
      roleTags: ['자율규제', '회원사관리', '업계표준'],
    },
    depositInsurance: {
      id: 'dicj',
      nameKr: '예금보험기구',
      nameEn: 'Deposit Insurance Corporation of Japan',
      nameLocal: 'DICJ',
      roleDescription: '금융회사 부실 시 예금자를 보호하기 위해 보험료를 징수하고 보험금을 지급하는 일본의 기관.',
      roleTags: ['예금자보호', '예보료징수'],
    },
    itInfra: {
      id: 'quick',
      nameKr: '퀵코퍼레이션',
      nameEn: 'QUICK Corp',
      nameLocal: 'QUICK',
      roleDescription: '거래소 시세 데이터와 증권사 매매 시스템을 연동하는 일본의 금융 IT·정보 서비스 기업.',
      roleTags: ['시세데이터', 'IT인프라', '시스템연동'],
    },
    globalCustodian: {
      id: 'euroclear-jp',
      nameKr: '유로클리어',
      nameEn: 'Euroclear',
      nameLocal: 'Euroclear',
      roleDescription: '해외주식 매매 체결 후 국제 예탁·정산을 처리하는 글로벌 중앙예탁결제기구.',
      roleTags: ['해외예탁', '국제결제', '크로스보더정산'],
    },
  },
  {
    country: 'TW',
    broker: {
      id: 'broker-tw',
      nameKr: '토스증권 TW',
      nameEn: 'Toss Securities TW',
      nameLocal: '토스證券',
      roleDescription: '대만 개인 투자자 대상 주식 거래 서비스를 제공하는 증권사. 각 연계기관을 통해 주문 체결, 예탁, 자금 이동, 규제 준수를 수행한다.',
      roleTags: ['주식거래', '증권중개', '고객자산관리'],
    },
    exchange: {
      id: 'twse',
      nameKr: '대만증권거래소',
      nameEn: 'Taiwan Stock Exchange',
      nameLocal: 'TWSE',
      roleDescription: '대만 상장 주식 시장을 운영하며 매매 체결과 시장 감시를 담당하는 거래소.',
      roleTags: ['주식거래', '시장운영', '시세제공'],
    },
    depository: {
      id: 'tdcc',
      nameKr: '대만집중보관결제',
      nameEn: 'Taiwan Depository & Clearing Corporation',
      nameLocal: 'TDCC',
      roleDescription: '상장 증권의 중앙예탁과 매매 체결 후 증권 인도를 처리하는 대만의 중앙예탁결제기관.',
      roleTags: ['예탁', 'CCP청산', '증권결제'],
    },
    clearing: {
      id: 'fisc',
      nameKr: '재금정보',
      nameEn: 'Financial Information Service Co.',
      nameLocal: 'FISC',
      roleDescription: '대만 금융기관 간 자금 이체와 지급결제망을 운영하여 증권대금 결제를 중계하는 기관.',
      roleTags: ['자금이체', '지급결제망', '실시간송금'],
    },
    centralbank: {
      id: 'cbc',
      nameKr: '대만중앙은행',
      nameEn: 'Central Bank of the Republic of China (Taiwan)',
      nameLocal: 'CBC',
      roleDescription: '중앙은행으로서 지급결제제도를 감시하고 은행 간 최종 결제 시스템을 운영한다.',
      roleTags: ['지급결제감시', '통화정책', '최종결제'],
    },
    regulator: {
      id: 'fsc-tw',
      nameKr: '금융감독관리위원회',
      nameEn: 'Financial Supervisory Commission (Taiwan)',
      nameLocal: 'FSC',
      roleDescription: '금융투자업 인가·등록과 금융시장 전반의 정책 및 감독을 총괄하는 대만 정부기관.',
      roleTags: ['인가/등록', '시장감독', '건전성감독'],
    },
    kyc: {
      id: 'mjib',
      nameKr: '법무부조사국',
      nameEn: 'Investigation Bureau, Ministry of Justice',
      nameLocal: 'MJIB',
      roleDescription: '의심거래보고를 분석하여 자금세탁을 방지하는 대만의 KYC/AML 총괄 기관.',
      roleTags: ['KYC/AML', '의심거래보고', '자금세탁방지'],
    },
    assoc: {
      id: 'tsa',
      nameKr: '증권상업동업공회',
      nameEn: 'Taiwan Securities Association',
      nameLocal: 'TSA',
      roleDescription: '증권업계의 자율규제와 영업행위 규범을 관리하는 대만의 업계 협회.',
      roleTags: ['자율규제', '회원사관리', '업계표준'],
    },
    depositInsurance: {
      id: 'cdic-tw',
      nameKr: '중앙존관보험공사',
      nameEn: 'Central Deposit Insurance Corporation',
      nameLocal: 'CDIC',
      roleDescription: '금융회사 부실 시 예금자를 보호하기 위해 보험료를 징수하고 보험금을 지급하는 대만의 기관.',
      roleTags: ['예금자보호', '예보료징수'],
    },
    itInfra: {
      id: 'tej',
      nameKr: '대만경제신문 데이터',
      nameEn: 'Taiwan Economic Journal',
      nameLocal: 'TEJ',
      roleDescription: '거래소 시세 데이터와 증권사 매매 시스템을 연동하는 대만의 금융 IT·정보 서비스 기업.',
      roleTags: ['시세데이터', 'IT인프라', '시스템연동'],
    },
    globalCustodian: {
      id: 'euroclear-tw',
      nameKr: '유로클리어',
      nameEn: 'Euroclear',
      nameLocal: 'Euroclear',
      roleDescription: '해외주식 매매 체결 후 국제 예탁·정산을 처리하는 글로벌 중앙예탁결제기구.',
      roleTags: ['해외예탁', '국제결제', '크로스보더정산'],
    },
  },
];

const CORE_GROUPS: GroupId[] = ['broker', 'exchange', 'depository', 'clearing', 'centralbank', 'regulator', 'kyc'];

function buildInstitution(country: CountryCode, groupId: GroupId, seed: SeedEntry, isCenter: boolean): Institution {
  return {
    id: seed.id,
    groupId,
    country,
    category: CATEGORIES[groupId],
    nameKr: seed.nameKr,
    nameEn: seed.nameEn,
    nameLocal: seed.nameLocal,
    roleDescription: seed.roleDescription,
    roleTags: seed.roleTags,
    isCore: CORE_GROUPS.includes(groupId),
    isCenter,
  };
}

export const INSTITUTIONS: Institution[] = SEEDS.flatMap((seed) => [
  buildInstitution(seed.country, 'broker', seed.broker, true),
  buildInstitution(seed.country, 'exchange', seed.exchange, false),
  buildInstitution(seed.country, 'depository', seed.depository, false),
  buildInstitution(seed.country, 'clearing', seed.clearing, false),
  buildInstitution(seed.country, 'centralbank', seed.centralbank, false),
  buildInstitution(seed.country, 'regulator', seed.regulator, false),
  buildInstitution(seed.country, 'kyc', seed.kyc, false),
  buildInstitution(seed.country, 'assoc', seed.assoc, false),
  buildInstitution(seed.country, 'depositInsurance', seed.depositInsurance, false),
  buildInstitution(seed.country, 'itInfra', seed.itInfra, false),
  buildInstitution(seed.country, 'globalCustodian', seed.globalCustodian, false),
]);

function buildEdgesForCountry(seed: CountrySeed): Relationship[] {
  const c = seed.country.toLowerCase();
  const flows = (...f: FlowTag[]) => f;
  return [
    {
      id: `${c}-regulator-broker`,
      source: seed.regulator.id,
      target: seed.broker.id,
      label: '인가/시장 감독',
      direction: 'uni',
      flows: flows('hierarchy', 'kyc'),
    },
    {
      id: `${c}-broker-exchange`,
      source: seed.broker.id,
      target: seed.exchange.id,
      label: '주문 라우팅',
      direction: 'bi',
      flows: flows('settlement'),
    },
    {
      id: `${c}-exchange-depository`,
      source: seed.exchange.id,
      target: seed.depository.id,
      label: '청산(CCP)/결제 지시',
      direction: 'uni',
      flows: flows('settlement'),
    },
    {
      id: `${c}-depository-clearing`,
      source: seed.depository.id,
      target: seed.clearing.id,
      label: '대금 결제 지시',
      direction: 'uni',
      flows: flows('settlement'),
    },
    {
      id: `${c}-clearing-centralbank`,
      source: seed.clearing.id,
      target: seed.centralbank.id,
      label: '지급결제/자금이체',
      direction: 'uni',
      flows: flows('settlement'),
    },
    {
      id: `${c}-broker-kyc`,
      source: seed.broker.id,
      target: seed.kyc.id,
      label: 'KYC/AML 보고',
      direction: 'uni',
      flows: flows('kyc'),
    },
    {
      id: `${c}-regulator-assoc`,
      source: seed.regulator.id,
      target: seed.assoc.id,
      label: '자율규제 감독',
      direction: 'uni',
      flows: flows('hierarchy'),
    },
    {
      id: `${c}-assoc-broker`,
      source: seed.assoc.id,
      target: seed.broker.id,
      label: '회원사 관리',
      direction: 'bi',
      flows: flows('hierarchy'),
    },
    {
      id: `${c}-regulator-depositinsurance`,
      source: seed.regulator.id,
      target: seed.depositInsurance.id,
      label: '예금자보호 감독',
      direction: 'uni',
      flows: flows('hierarchy'),
    },
    {
      id: `${c}-itinfra-exchange`,
      source: seed.itInfra.id,
      target: seed.exchange.id,
      label: '시세데이터 연동',
      direction: 'bi',
      flows: flows('hierarchy'),
    },
    {
      id: `${c}-broker-globalcustodian`,
      source: seed.broker.id,
      target: seed.globalCustodian.id,
      label: '해외주식 예탁/정산',
      direction: 'bi',
      flows: flows('overseas'),
    },
  ];
}

export const RELATIONSHIPS: Relationship[] = SEEDS.flatMap(buildEdgesForCountry);

export function getInstitutionsByCountry(country: CountryCode): Institution[] {
  return INSTITUTIONS.filter((inst) => inst.country === country);
}

export function getRelationshipsByCountry(country: CountryCode): Relationship[] {
  const ids = new Set(getInstitutionsByCountry(country).map((inst) => inst.id));
  return RELATIONSHIPS.filter((rel) => ids.has(rel.source) && ids.has(rel.target));
}

export function getCounterparts(institution: Institution): Institution[] {
  return INSTITUTIONS.filter((inst) => inst.groupId === institution.groupId).sort((a, b) =>
    a.country.localeCompare(b.country),
  );
}

export function getRelatedRelationships(institutionId: string): Relationship[] {
  return RELATIONSHIPS.filter((rel) => rel.source === institutionId || rel.target === institutionId);
}
