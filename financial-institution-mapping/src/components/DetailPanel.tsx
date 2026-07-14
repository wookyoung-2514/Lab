import { INSTITUTIONS, getCounterparts, getRelatedRelationships } from '../data/institutions';
import { COUNTRY_META } from '../data/types';
import type { Institution } from '../data/types';

interface DetailPanelProps {
  institution: Institution | null;
}

function findInstitution(id: string): Institution | undefined {
  return INSTITUTIONS.find((inst) => inst.id === id);
}

export default function DetailPanel({ institution }: DetailPanelProps) {
  if (!institution) {
    return (
      <aside className="detail-panel">
        <p className="detail-panel__placeholder">기관을 클릭하면 상세 정보가 표시됩니다.</p>
      </aside>
    );
  }

  const relations = getRelatedRelationships(institution.id);
  const counterparts = getCounterparts(institution);

  return (
    <aside className="detail-panel">
      <div className="detail-panel__category">{institution.category}</div>
      <h2 className="detail-panel__title">
        {COUNTRY_META[institution.country].flag} {institution.nameKr}
      </h2>
      <div className="detail-panel__names">
        <div>{institution.nameEn}</div>
        <div>{institution.nameLocal}</div>
      </div>
      <p className="detail-panel__desc">{institution.roleDescription}</p>
      <div className="detail-panel__tags">
        {institution.roleTags.map((tag) => (
          <span key={tag} className="badge">
            {tag}
          </span>
        ))}
      </div>

      <section className="detail-panel__section">
        <h3>기관 관계</h3>
        <ul className="relation-list">
          {relations.map((rel) => {
            const isSource = rel.source === institution.id;
            const otherId = isSource ? rel.target : rel.source;
            const other = findInstitution(otherId);
            const arrow = rel.direction === 'bi' ? '↔' : isSource ? '→' : '←';
            return (
              <li key={rel.id}>
                <span className="relation-list__other">{other?.nameKr ?? otherId}</span>
                <span className="relation-list__arrow"> {arrow} </span>
                <span className="relation-list__label">{rel.label}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="detail-panel__section">
        <h3>3국 대응기관</h3>
        <ul className="counterpart-list">
          {counterparts.map((cp) => (
            <li key={cp.id} className={cp.id === institution.id ? 'counterpart-list__current' : ''}>
              <span>{COUNTRY_META[cp.country].flag}</span>
              <span>{cp.nameKr}</span>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
