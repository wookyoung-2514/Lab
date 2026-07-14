import type { GroupId } from '../data/types';

interface IconProps {
  size?: number;
  className?: string;
}

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

function BrokerIcon({ size = 24, className }: IconProps) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <path d="M3 16l6-6 4 4 8-8" />
      <path d="M15 6h6v6" />
    </svg>
  );
}

function ExchangeIcon({ size = 24, className }: IconProps) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <rect x="4" y="12" width="3.2" height="8" rx="0.6" />
      <rect x="10.4" y="6" width="3.2" height="14" rx="0.6" />
      <rect x="16.8" y="9.5" width="3.2" height="10.5" rx="0.6" />
    </svg>
  );
}

function DepositoryIcon({ size = 24, className }: IconProps) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <rect x="5" y="11" width="14" height="10" rx="2.2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

function ClearingIcon({ size = 24, className }: IconProps) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <rect x="3" y="6" width="18" height="13" rx="2.2" />
      <path d="M3 10.5h18" />
      <path d="M7 15h4" />
    </svg>
  );
}

function CentralBankIcon({ size = 24, className }: IconProps) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <path d="M3 10l9-6 9 6" />
      <path d="M4 10h16" />
      <path d="M5 10v9M10 10v9M14 10v9M19 10v9" />
      <path d="M3 21h18" />
    </svg>
  );
}

function RegulatorIcon({ size = 24, className }: IconProps) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <path d="M12 4v16" />
      <path d="M6 20h12" />
      <path d="M5 8h14" />
      <path d="M5 8l-3 5a3 3 0 0 0 6 0l-3-5z" />
      <path d="M19 8l-3 5a3 3 0 0 0 6 0l-3-5z" />
    </svg>
  );
}

function KycIcon({ size = 24, className }: IconProps) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <circle cx="7.5" cy="16.5" r="3.5" />
      <path d="M10.3 13.7L19.5 4.5" />
      <path d="M16 8l3 3" />
      <path d="M18.2 5.8l2 2" />
    </svg>
  );
}

function AssocIcon({ size = 24, className }: IconProps) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 20c0-3.3 2.5-6 5.5-6s5.5 2.7 5.5 6" />
      <circle cx="17.5" cy="9.5" r="2.2" />
      <path d="M15.8 20c.3-2.4 1.8-4.3 4.2-4.8" />
    </svg>
  );
}

function DepositInsuranceIcon({ size = 24, className }: IconProps) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <path d="M12 3.5l7 2.7v5.3c0 4.6-2.9 7.5-7 8.5-4.1-1-7-3.9-7-8.5V6.2l7-2.7z" />
      <path d="M9 12l2 2 4-4.2" />
    </svg>
  );
}

function ItInfraIcon({ size = 24, className }: IconProps) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <rect x="3" y="4.5" width="18" height="12" rx="2" />
      <path d="M8 20h8" />
      <path d="M12 16.5v3.5" />
    </svg>
  );
}

function GlobalCustodianIcon({ size = 24, className }: IconProps) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17" />
      <path d="M12 3.5c2.6 2.4 2.6 14.6 0 17" />
      <path d="M12 3.5c-2.6 2.4-2.6 14.6 0 17" />
    </svg>
  );
}

const ICON_MAP: Record<GroupId, (props: IconProps) => JSX.Element> = {
  broker: BrokerIcon,
  exchange: ExchangeIcon,
  depository: DepositoryIcon,
  clearing: ClearingIcon,
  centralbank: CentralBankIcon,
  regulator: RegulatorIcon,
  kyc: KycIcon,
  assoc: AssocIcon,
  depositInsurance: DepositInsuranceIcon,
  itInfra: ItInfraIcon,
  globalCustodian: GlobalCustodianIcon,
};

export function GroupIcon({ groupId, size, className }: { groupId: GroupId } & IconProps) {
  const Icon = ICON_MAP[groupId];
  return <Icon size={size} className={className} />;
}
