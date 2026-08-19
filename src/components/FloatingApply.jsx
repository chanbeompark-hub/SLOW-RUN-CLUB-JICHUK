import { ApplicationLink } from './ApplicationLink'

export function FloatingApply({ url }) {
  return (
    <div className="floating-apply">
      <ApplicationLink url={url}>첫 슬로우 조깅 신청하기</ApplicationLink>
    </div>
  )
}
