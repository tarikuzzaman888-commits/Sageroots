import { IconAward, IconBuildingBank, IconCertificate, IconShieldCheck, IconUsers } from '@tabler/icons-react'

const items = [
  [IconCertificate, 'British Council Certified'],
  [IconShieldCheck, 'ICO Registered'],
  [IconBuildingBank, 'UCAS Application Support'],
  [IconUsers, '5,000+ Students Placed'],
  [IconAward, '50+ Partner Universities'],
]

export default function TrustBar() {
  return (
    <div className="trust-bar">
      <div className="container trust-inner">
        {items.map(([Icon, label]: any) => (
          <div className="trust-item" key={label}>
            <div className="trust-icon"><Icon size={22} /></div>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

