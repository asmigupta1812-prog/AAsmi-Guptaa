import {CHANDIGARH_CENTRES, INSTITUTE_INFO, INSTITUTE_MEDIA} from '../data/pioneerData';
import {ResilientPhoto} from './ResilientPhoto';

export function Footer() {
  return (
    <footer className="relative bg-[#1A060A] border-t border-[#B91C1C]/35 text-[#F5E8EA] py-12">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-11 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        <div>
          <div className="inline-block rounded-md bg-white px-3 py-1.5 mb-3">
            <ResilientPhoto
              src={INSTITUTE_MEDIA.logoUrl}
              alt={INSTITUTE_MEDIA.logoAlt}
              loading="lazy"
              className="h-6 w-auto object-contain"
            />
          </div>
          <p className="text-xs leading-relaxed text-[#E7D3D6]">
            Established in {INSTITUTE_INFO.establishedYear} in {INSTITUTE_INFO.city} and led by{' '}
            {INSTITUTE_INFO.founder}. Math, Science &amp; English coaching for Classes 7–12, JEE
            Main &amp; Advanced, Olympiads, NTSE, NDA, CDS, and SSB.
          </p>
        </div>

        <div>
          <p className="font-mono-hud text-xs text-white mb-2">Chandigarh Centres</p>
          <ul className="space-y-1.5 text-xs text-[#E7D3D6]">
            {CHANDIGARH_CENTRES.map((branch) => (
              <li key={branch.id}>
                {branch.address}, {branch.city}
              </li>
            ))}
          </ul>
        </div>

        <div className="md:text-right">
          <p className="font-mono-hud text-xs text-white mb-2">Contact &amp; Updates</p>
          <p className="font-mono-hud text-xs tabular-nums mb-2 text-[#FECACA]">
            {INSTITUTE_INFO.phones.join(' · ')}
          </p>
          <p className="font-mono-hud text-xs text-[#FCA5A5]">
            Copyright © {INSTITUTE_INFO.establishedYear}–2026 {INSTITUTE_INFO.name}. All Rights
            Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
