import { useMemo, useState } from 'react';
import FilterBar from './components/FilterBar';
import GraphCanvas from './components/GraphCanvas';
import DetailPanel from './components/DetailPanel';
import { getInstitutionsByCountry, getRelationshipsByCountry } from './data/institutions';
import type { CountryCode, FlowTag, Institution } from './data/types';
import './App.css';

export default function App() {
  const [coreOnly, setCoreOnly] = useState(false);
  const [country, setCountry] = useState<CountryCode>('KR');
  const [activeFlow, setActiveFlow] = useState<FlowTag | 'all'>('all');
  const [selected, setSelected] = useState<Institution | null>(null);

  const institutions = useMemo(() => {
    const all = getInstitutionsByCountry(country);
    return coreOnly ? all.filter((inst) => inst.isCore) : all;
  }, [country, coreOnly]);

  const relationships = useMemo(() => {
    const all = getRelationshipsByCountry(country);
    const ids = new Set(institutions.map((inst) => inst.id));
    return all.filter((rel) => ids.has(rel.source) && ids.has(rel.target));
  }, [country, institutions]);

  const handleCountryChange = (c: CountryCode) => {
    setCountry(c);
    setSelected(null);
  };

  const handleCoreOnlyChange = (v: boolean) => {
    setCoreOnly(v);
    setSelected((prev) => (prev && (!v || prev.isCore) ? prev : null));
  };

  return (
    <div className="app">
      <header className="app__header">
        <h1>금융 연계기관 매핑</h1>
      </header>
      <FilterBar
        coreOnly={coreOnly}
        onCoreOnlyChange={handleCoreOnlyChange}
        country={country}
        onCountryChange={handleCountryChange}
        activeFlow={activeFlow}
        onFlowChange={setActiveFlow}
      />
      <div className="app__body">
        <GraphCanvas
          key={`${country}-${coreOnly}`}
          institutions={institutions}
          relationships={relationships}
          activeFlow={activeFlow}
          selectedId={selected?.id ?? null}
          onSelect={setSelected}
        />
        <DetailPanel institution={selected} />
      </div>
    </div>
  );
}
