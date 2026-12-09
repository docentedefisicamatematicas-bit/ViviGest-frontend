import { Link } from 'react-router'
import { Icon } from './Icon'
export function Brand({ compact = false }) {
  return (
    <Link className="inline-flex items-center gap-3" to="/">
      <span className="grid size-9 place-items-center rounded-xl bg-[#0A2463] text-white shadow-[0_6px_18px_rgba(10,36,99,.25)]">
      <Icon name="building" className="size-5" />
      </span>
      {!compact && (
        <span className="text-[19px] font-extrabold tracking-[-.045em] text-[#16213E]">
          Vivi<span className="text-[#0A2463]">Gest</span>
        </span>
      )}
    </Link>
  )
}

export default Brand;