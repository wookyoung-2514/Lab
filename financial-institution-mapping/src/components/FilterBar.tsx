import type { CountryCode, FlowTag } from '../data/types';
import { COUNTRY_META } from '../data/types';

const COUNTRIES: CountryCode[] = ['KR', 'JP', 'TW'];

const FLOW_TABS: { key: FlowTag | 'all'; label: string }[] = [
  { key: 'all', label: '전체' },
  { key: 'hierarchy', label: '계층 구조' },
  { key: 'settlement', label: '결제 플로우' },
  { key: 'kyc', label: 'KYC/인가' },
  { key: 'overseas', label: '해외주식' },
];

interface FilterBarProps {
  coreOnly: boolean;
  onCoreOnlyChange: (v: boolean) => void;
  country: CountryCode;
  onCountryChange: (c: CountryCode) => void;
  activeFlow: FlowTag | 'all';
  onFlowChange: (f: FlowTag | 'all') => void;
}

export default function FilterBar({
  coreOnly,
  onCoreOnlyChange,
  country,
  onCountryChange,
  activeFlow,
  onFlowChange,
}: FilterBarProps) {
  return (
    <div className="filter-bar">
      <div className="filter-row">
        <button
          type="button"
          className={`toggle-btn${coreOnly ? ' toggle-btn--active' : ''}`}
          onClick={() => onCoreOnlyChange(!coreOnly)}
        >
          핵심 기관만
        </button>
        <div className="tab-group">
          {COUNTRIES.map((c) => (
            <button
              key={c}
              type="button"
              className={`tab-btn${country === c ? ' tab-btn--active' : ''}`}
              onClick={() => onCountryChange(c)}
            >
              {COUNTRY_META[c].flag} {COUNTRY_META[c].label}
            </button>
          ))}
        </div>
      </div>
      <div className="filter-row">
        <div className="tab-group">
          {FLOW_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`tab-btn${activeFlow === tab.key ? ' tab-btn--active' : ''}`}
              onClick={() => onFlowChange(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
