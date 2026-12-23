export function BrandMark() {
  return <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <path d="M20 2 37 12v16L20 38 3 28V12L20 2Z" fill="#243754" stroke="#91a9d2" strokeWidth="1.5"/>
    <path d="M13 10h14M13 30h14M15 11c0 5 1 6 5 9-4 3-5 5-5 9m10-18c0 5-1 6-5 9 4 3 5 5 5 9" stroke="#dce8ff" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="m16 27 4-5 4 5Z" fill="#a8c7ff"/>
  </svg>;
}

export function Arrow({ back = false }) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" style={back ? {transform:"rotate(180deg)"} : undefined}>
    <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}

export function Spark({size = 16}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 2c1.2 6.1 3.9 8.8 10 10-6.1 1.2-8.8 3.9-10 10C10.8 15.9 8.1 13.2 2 12 8.1 10.8 10.8 8.1 12 2Z" fill="currentColor"/>
  </svg>;
}
