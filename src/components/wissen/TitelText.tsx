import React from 'react';

/**
 * Titel mit mehreren Namen («Hose abe/Schnauz/Schwimmen») brechen nur nach dem
 * Schrägstrich um, jeder Name bleibt ganz (Remo 31.12.2026). Der Text selbst ist unverändert.
 */
export const TitelText: React.FC<{ titel: string }> = ({ titel }) => {
  const namen = titel.split('/');
  if (namen.length === 1) return <>{titel}</>;
  return (
    <>
      {namen.map((name, i) => (
        <React.Fragment key={i}>
          <span className="whitespace-nowrap">{i < namen.length - 1 ? `${name}/` : name}</span>
          {i < namen.length - 1 && <wbr />}
        </React.Fragment>
      ))}
    </>
  );
};
