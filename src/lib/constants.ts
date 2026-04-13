// pikipixi Option B "Luminous Lab" Design Tokens
// LAB-first color system derived from brand-book v3

export const colors = {
  // 60% Dominant
  white: '#FFFFFF',
  // 30% Primary
  coral: '#E8967A',
  coralLight: '#F2B8A4',
  coralDark: '#D47A5E',
  // 10% Accent
  teal: '#3B9C94',
  tealLight: '#5BB8B0',
  tealDark: '#2A7A73',
  // Support
  charcoal: '#374151',
  charcoalLight: '#4B5563',
  // Highlight
  morningLight: '#FEF3E2',
  // Science Accent (borrowed from Option A)
  iris: '#5B4A8A',
  irisLight: '#7B6AAA',
  // Neutrals
  slate: '#6B7280',
  gray100: '#F3F4F6',
  gray50: '#F9FAFB',
} as const

export const products = {
  essence: {
    slug: 'essence',
    name: 'Re:Link Essence',
    nameKo: '리링크 에센스',
    subtitle: 'Bond Repair Technology',
    volume: '100ml',
    price: '₩45,000',
    priceNote: '₩450/ml',
    color: '#F0E0C8', // formulation color
    tagline: '끊어진 결합을 다시 잇는다',
    description: '논문 검증된 본드 리페어 에센스. Corelink-S가 모발 자연 pH 5.5에서 활성화되어 끊어진 이황결합을 재건하고, Keratin Plussome이 손상 부위를 선택적으로 찾아 케라틴을 전달합니다.',
    tech: [
      { name: 'Corelink-S', concentration: '1-2%', role: '본드 리페어' },
      { name: 'Keratin Plussome', concentration: '최적 농도', role: '스마트 전달' },
    ],
    usage: '샴푸 후 수건으로 70% 물기 제거 → 1-2 펌프를 중간~모발 끝에 도포 → 헹구지 않음',
    hero: '액체가 모발에 스며들며 결합을 잇는다',
  },
  mist: {
    slug: 'mist',
    name: 'Re:Link Mist',
    nameKo: '리링크 미스트',
    subtitle: 'Bond Protect + Fragrance',
    volume: '100ml',
    price: '₩39,000',
    priceNote: '₩390/ml',
    color: '#F5F2ED', // formulation color
    tagline: '이어진 것을 지킨다',
    description: '뿌리는 순간이 힐링의 시간. Corelink-S 0.1%가 모발 표면을 보호하고, Rice Fields at Dusk 향이 4시간 지속됩니다. 과학이 만든 미스트, 향수처럼 쓸 수 있는 헤어케어.',
    tech: [
      { name: 'Corelink-S', concentration: '0.1%', role: '표면 보호' },
      { name: 'Keratin Plussome', concentration: '최적 농도', role: '모발 코팅' },
    ],
    usage: '건조한 모발에 20cm 거리에서 3-5회 스프레이',
    hero: '미세한 분무가 모발을 감싸며 보호한다',
  },
} as const

export const fragrance = {
  name: 'Rice Fields at Dusk',
  nameKo: '저녁 들판',
  top: { notes: '유자 + 오리자(쌀)', description: '한국 겨울 아침처럼 청량하게' },
  middle: { notes: '화이트 피오니 + 로즈마리', description: '우아하고 싱그러운' },
  base: { notes: '샌달우드 + 앰버', description: '따뜻하고 깊은 잔향, 4시간 지속' },
}

export const navigation = [
  { name: 'Story', nameKo: '스토리', href: '/story' },
  { name: 'Products', nameKo: '제품', href: '/products' },
  { name: 'Science', nameKo: '과학', href: '/science' },
  { name: 'Transparency', nameKo: '투명성', href: '/transparency' },
  { name: 'Brand A', nameKo: '연구자의 서재', href: '/brand1' },
  { name: 'Brand B', nameKo: '빛나는 연구실', href: '/brand' },
  { name: 'Brand C', nameKo: '연금술', href: '/brand3' },
]

export const brandGuideSections = [
  { name: 'Overview', nameKo: '개요', path: '' },
  { name: 'Colors', nameKo: '컬러 시스템', path: '/colors' },
  { name: 'Typography', nameKo: '타이포그래피', path: '/typography' },
  { name: 'Logo', nameKo: '로고 시스템', path: '/logo' },
  { name: 'Visual Language', nameKo: '비주얼 언어', path: '/visual' },
  { name: 'Packaging', nameKo: '패키징', path: '/packaging' },
  { name: 'Voice & Tone', nameKo: '보이스 & 톤', path: '/voice' },
]

export const brandGuideNav = brandGuideSections.map(s => ({
  ...s,
  href: `/brand${s.path}`,
}))
