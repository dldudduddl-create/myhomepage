'use client';

import React from 'react';
import { MapPin, Phone, Clock, Award, Leaf, ExternalLink } from 'lucide-react';

interface HeritageStorySectionProps {
  primaryColor?: string;
  locale?: 'ko' | 'en';
}

const PROCESS_STEPS_KO = [
  {
    step: '01',
    title: '100% 국내산 원재료 선별',
    desc: '결이 단단한 국산 배추와 아삭한 열무, 태양초 고춧가루, 마늘·생강·쪽파까지 매일 아침 직접 눈으로 보고 고릅니다.',
    imageUrl: '/images/brand/ingredients-flatlay.jpg',
    alt: '이재하김치 국내산 원재료 한눈에 보기',
  },
  {
    step: '02',
    title: '신선 손질 · 저염 절임',
    desc: '어린 열무와 양파, 홍고추 등 채소를 깨끗이 손질한 뒤 천일염으로 숨이 죽지 않게 아삭한 식감만 살려 절입니다.',
    imageUrl: '/images/brand/ingredients-bowl.jpg',
    alt: '손질된 신선한 채소와 생강 고추 양파',
  },
  {
    step: '03',
    title: '황금비율 특제 양념 배합',
    desc: '직접 쑨 찹쌀풀과 감칠맛 육수, 곱고 굵은 고춧가루를 장인의 비율로 배합해 텁텁하지 않고 시원한 깊은 맛을 냅니다.',
    imageUrl: '/images/brand/yeolmu-seasoning.jpg',
    alt: '특제 김치 양념을 붓는 과정',
  },
  {
    step: '04',
    title: '당일 손맛 버무림 · 위생 출고',
    desc: '주문량에 맞춰 매일 정성껏 버무린 뒤 위생 이중 밀봉 용기와 아이스팩으로 꼼꼼히 포장해 산지처럼 신선하게 보냅니다.',
    imageUrl: '/images/brand/yeolmu-packing.jpg',
    alt: '갓 버무린 열무김치를 위생 용기에 담는 모습',
  },
];

const PROCESS_STEPS_EN = [
  {
    step: '01',
    title: '100% Korean Produce Selection',
    desc: 'Every morning we hand-inspect firm Korean napa cabbage, tender yeolmu radish, sun-dried chili powder, garlic, ginger, and scallions.',
    imageUrl: '/images/brand/ingredients-flatlay.jpg',
    alt: 'Fresh Korean kimchi ingredients laid out neatly',
  },
  {
    step: '02',
    title: 'Fresh Prep & Light Sea-Salt Brining',
    desc: 'Young radish greens, sweet onions, and red chilies are carefully trimmed and lightly brined in Shinan sea salt to lock in crunch.',
    imageUrl: '/images/brand/ingredients-bowl.jpg',
    alt: 'Freshly prepared onions, ginger, chili peppers, and greens',
  },
  {
    step: '03',
    title: 'Master’s Golden-Ratio Seasoning',
    desc: 'House-simmered savory broth, glutinous rice paste, and fine-plus-coarse chili flakes blend into a bright, clean, deeply flavorful paste.',
    imageUrl: '/images/brand/yeolmu-seasoning.jpg',
    alt: 'Pouring house-made crimson kimchi seasoning paste',
  },
  {
    step: '04',
    title: 'Same-Day Hand Mixing & Cold Dispatch',
    desc: 'Seasoned fresh to order each day, then double-sealed in hygienic containers with ice packs so every jar arrives crisp.',
    imageUrl: '/images/brand/yeolmu-packing.jpg',
    alt: 'Packing freshly mixed yeolmu kimchi into hygienic containers',
  },
];

const HANSANG_GALLERY_KO = [
  {
    name: '간장게장 한상',
    price: '29,000원',
    tag: '오프라인 대표',
    desc: '국내산 암꽃게로 정성껏 담근 감칠맛 가득한 간장게장과 곤드레밥상이 어우러져 더욱 푸짐하게 즐길 수 있는 한 상입니다.',
    imageUrl: '/images/brand/gejang-hansang.jpg',
  },
  {
    name: '코다리 한상',
    price: '24,000원',
    tag: '매장 인기',
    desc: '매콤달콤한 양념을 듬뿍 얹은 코다리구이와 곤드레밥상이 어우러져 풍성한 맛을 즐길 수 있는 한 상입니다.',
    imageUrl: '/images/brand/kodari-hansang.jpg',
  },
  {
    name: '곤드레밥상 특선',
    price: '20,000원',
    tag: '가족 추천',
    desc: '기본 곤드레밥상에 한우와 한돈을 섞어 만든 육즙 가득한 떡갈비를 곁들여 더욱 든든하고 풍성하게 즐길 수 있는 한 상입니다.',
    imageUrl: '/images/brand/tteokgalbi-hansang.jpg',
  },
  {
    name: '곤드레밥상 본연',
    price: '15,000원',
    tag: '시그니처 기본',
    desc: '강원도 영월에서 계약재배한 부드러운 생곤드레로 지은 곤드레밥과 구수한 된장찌개, 서대구이, 잡채, 수제 도토리묵, 직접 담근 김치 등 다채로운 반찬으로 구성된 곤드레밥집의 기본 한 상입니다.',
    imageUrl: '/images/brand/gondre-bapsang.jpg',
  },
];

const HANSANG_GALLERY_EN = [
  {
    name: 'Soy-Marinated Crab Hansang',
    price: '₩29,000',
    tag: 'Signature',
    desc: 'A lavish table pairing rich soy-marinated Korean female blue crab with fragrant Yeongwol gondre rice and seasonal banchan.',
    imageUrl: '/images/brand/gejang-hansang.jpg',
  },
  {
    name: 'Spicy Glazed Pollack Hansang',
    price: '₩24,000',
    tag: 'Popular',
    desc: 'Crispy-outside, tender-inside pollack generously glazed in sweet-spicy house sauce alongside our full gondre bapsang.',
    imageUrl: '/images/brand/kodari-hansang.jpg',
  },
  {
    name: 'Special Gondre Bapsang',
    price: '₩20,000',
    tag: 'Family Pick',
    desc: 'Our classic gondre bapsang elevated with juicy grilled tteokgalbi crafted from Korean Hanwoo beef and Handon pork.',
    imageUrl: '/images/brand/tteokgalbi-hansang.jpg',
  },
  {
    name: 'Original Gondre Bapsang',
    price: '₩15,000',
    tag: 'Classic',
    desc: 'Tender contract-grown Yeongwol gondre rice, savory doenjang stew, grilled sole, japchae, handmade acorn jelly, and daily kimchi.',
    imageUrl: '/images/brand/gondre-bapsang.jpg',
  },
];

const BRANCH_STORES_KO = [
  {
    since: 'SINCE 2015',
    name: '김주리 곤드레밥집 구월점',
    address: '인천 남동구 인주대로626번길 6 (구월동 1148-1)',
    phone: '032-427-2522',
    hours: '매일 11:00 - 21:00 (평일 브레이크타임 15:00 - 17:00)',
    note: '가천대 길병원 사거리 인근 · 명절 당일 휴무',
  },
  {
    since: 'SINCE 2021',
    name: '김주리 곤드레밥집 서구점',
    address: '인천 서구 서곶로 253 (심곡동 261-8)',
    phone: '032-565-2521',
    hours: '매일 11:00 - 21:00 (라스트오더 마감 전 확인)',
    note: '이재하김치 제조 공방(3층 본심푸드) 본점 연계',
  },
];

const BRANCH_STORES_EN = [
  {
    since: 'SINCE 2015',
    name: 'Kim Jury Gondre Bapsang · Guwol',
    address: '6 Inju-daero 626beon-gil, Namdong-gu, Incheon (Guwol-dong 1148-1)',
    phone: '+82-32-427-2522',
    hours: 'Daily 11:00–21:00 (Weekday break 15:00–17:00)',
    note: 'Near Gachon Gil Hospital Intersection · Closed on major holiday days',
  },
  {
    since: 'SINCE 2021',
    name: 'Kim Jury Gondre Bapsang · Seogu',
    address: '253 Seogot-ro, Seo-gu, Incheon (Simgok-dong 261-8)',
    phone: '+82-32-565-2521',
    hours: 'Daily 11:00–21:00 (Check last order before closing)',
    note: 'Connected to Lee Jae-ha Kimchi Workshop (3F Bonsim Food)',
  },
];

const OFFICIAL_CHANNELS_KO = [
  {
    name: '네이버 스마트스토어',
    desc: '이재하김치 당일출고 공식 스토어',
    href: 'https://smartstore.naver.com/kimchimaster2015',
    badge: 'STORE',
  },
  {
    name: '인스타그램 @leejaeha_kimchi',
    desc: '매일 아침 김치 담그는 생생한 현장',
    href: 'https://www.instagram.com/leejaeha_kimchi/',
    badge: 'INSTAGRAM',
  },
  {
    name: '공식 유튜브 채널',
    desc: '김주리 곤드레밥집 · 이재하김치 이야기',
    href: 'https://youtube.com/channel/UCkOxOX-f23Oe7vvvlIotJOQ?si=z594wTQwIJbXNwph',
    badge: 'YOUTUBE',
  },
];

const OFFICIAL_CHANNELS_EN = [
  {
    name: 'Naver SmartStore',
    desc: 'Official Lee Jae-ha Kimchi shop (KR)',
    href: 'https://smartstore.naver.com/kimchimaster2015',
    badge: 'STORE',
  },
  {
    name: 'Instagram @leejaeha_kimchi',
    desc: 'Fresh daily kimchi-making stories',
    href: 'https://www.instagram.com/leejaeha_kimchi/',
    badge: 'INSTAGRAM',
  },
  {
    name: 'Official YouTube Channel',
    desc: 'Inside Kim Jury Gondre Bapsang',
    href: 'https://youtube.com/channel/UCkOxOX-f23Oe7vvvlIotJOQ?si=z594wTQwIJbXNwph',
    badge: 'YOUTUBE',
  },
];

export default function HeritageStorySection({
  primaryColor = '#16422C',
  locale = 'ko',
}: HeritageStorySectionProps) {
  const isEn = locale === 'en';
  const processSteps = isEn ? PROCESS_STEPS_EN : PROCESS_STEPS_KO;
  const hansangGallery = isEn ? HANSANG_GALLERY_EN : HANSANG_GALLERY_KO;
  const branchStores = isEn ? BRANCH_STORES_EN : BRANCH_STORES_KO;
  const officialChannels = isEn ? OFFICIAL_CHANNELS_EN : OFFICIAL_CHANNELS_KO;

  return (
    <>
      {/* 1. 장인의 철학 & 당일 제조 공정 */}
      <section
        id="craftsmanship"
        className="border-t border-stone-300/80 bg-[#F6F3EC] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white"
              style={{ backgroundColor: primaryColor }}
            >
              <Award className="h-3.5 w-3.5" /> MASTER &amp; CRAFT
            </span>
            <h2 className="font-serif-kr mt-4 text-2xl font-bold leading-snug text-stone-900 sm:text-3xl">
              {isEn ? (
                <>
                  Master Lee Jae-ha &amp; Founder Kim Jury:
                  <br className="hidden sm:block" /> Sincerity Served at Every Table
                </>
              ) : (
                <>
                  김치장인 이재하와 김주리 대표가
                  <br className="hidden sm:block" /> 매일 지켜온 한 상의 진심
                </>
              )}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              {isEn
                ? 'With the same cleanliness and trust we serve in our dining rooms, we personally inspect every step from ingredient sourcing to seasoning and packing.'
                : '식당에서 바로 내드리는 그 신뢰와 청결 그대로, 원재료 선별부터 양념 배합·포장까지 모든 과정을 직접 검수합니다.'}
            </p>
          </div>

          {/* 인물 에디토리얼 듀오 */}
          <div className="mt-12 grid gap-6 md:grid-cols-12">
            <article className="overflow-hidden rounded-3xl border border-stone-300/90 bg-[#FAF8F4] shadow-xs md:col-span-6">
              <div className="grid h-full sm:grid-cols-12">
                <div className="relative aspect-[4/5] bg-stone-900 sm:col-span-6 sm:aspect-auto">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/brand/master-leejaeha-cabbage.jpg"
                    alt={
                      isEn
                        ? 'Kimchi Master Lee Jae-ha holding fresh Korean napa cabbage'
                        : '국산 배추를 들고 있는 김치장인 이재하'
                    }
                    className="h-full w-full object-cover object-top"
                  />
                  <span
                    className="absolute left-3.5 top-3.5 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider text-white"
                    style={{ backgroundColor: '#B92B27' }}
                  >
                    {isEn ? 'Kimchi Master' : '김치장인'}
                  </span>
                </div>
                <div className="flex flex-col justify-center p-6 sm:col-span-6">
                  <p
                    className="text-[11px] font-semibold uppercase tracking-[0.2em]"
                    style={{ color: primaryColor }}
                  >
                    KIMCHI MASTER
                  </p>
                  <h3 className="font-serif-kr mt-2 text-xl font-bold text-stone-900">
                    {isEn ? 'Master Lee Jae-ha' : '이재하 김치장인'}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-stone-600 sm:text-sm">
                    {isEn
                      ? '“Great kimchi comes down to honest ingredients and dedication. As if preparing for my own family’s table, I never cut corners on a single cabbage leaf or spoonful of seasoning.”'
                      : '“김치는 결국 재료와 정직함의 차이입니다. 내 식탁, 내 가족이 매일 먹는다는 마음으로 배추 한 포기, 양념 한 숟가락도 허투루 넘기지 않습니다.”'}
                  </p>
                  <div className="mt-5 border-t border-stone-200 pt-3 text-[11px] font-medium text-stone-500">
                    {isEn
                      ? '100% Korean Produce · Signature Golden-Ratio Paste'
                      : '100% 국산 농산물 · 황금비율 수제 양념 원칙'}
                  </div>
                </div>
              </div>
            </article>

            <article className="overflow-hidden rounded-3xl border border-stone-300/90 bg-[#FAF8F4] shadow-xs md:col-span-6">
              <div className="grid h-full grid-cols-2 gap-0.5 bg-stone-300/60">
                <div className="relative min-h-[260px] bg-stone-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/brand/ceo-kimjuri-kitchen.jpg"
                    alt={
                      isEn
                        ? 'Founder Kim Jury smiling with a brass bowl of fresh kimchi in the kitchen'
                        : '주방에서 유기그릇 김치를 들고 웃는 김주리 대표'
                    }
                    className="h-full w-full object-cover object-top"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-stone-900/80 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-xs">
                    {isEn ? 'Kitchen Quality Lead' : '주방 총괄 검수'}
                  </span>
                </div>
                <div className="relative min-h-[260px] bg-stone-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/brand/ceo-kimjuri-hall.jpg"
                    alt={
                      isEn
                        ? 'Founder Kim Jury welcoming guests at Kim Jury Gondre Bapsang'
                        : '김주리 곤드레밥집 매장 홀의 김주리 대표'
                    }
                    className="h-full w-full object-cover object-top"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-stone-900/80 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-xs">
                    {isEn ? 'Guwol & Seogu Floor' : '구월·서구점 현장'}
                  </span>
                </div>
              </div>
              <div className="border-t border-stone-200/80 bg-[#FAF8F4] px-6 py-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif-kr text-lg font-bold text-stone-900">
                    {isEn
                      ? 'Kim Jury · Founder & Flagships'
                      : '김주리 대표 · 매장 직영 운영'}
                  </h3>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-white"
                    style={{ backgroundColor: primaryColor }}
                  >
                    SINCE 2015
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                  {isEn
                    ? '“Countless guests asked if they could buy our kimchi separately — that heartfelt request inspired the launch of Lee Jae-ha Kimchi online.”'
                    : '“매장을 찾아주신 수많은 손님들의 ‘김치만 따로 사고 싶다’는 한마디가 이재하김치 공식몰의 시작이 되었습니다.”'}
                </p>
              </div>
            </article>
          </div>

          {/* 4단계 당일 제조 공정 */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="group overflow-hidden rounded-2xl border border-stone-300/80 bg-[#FAF8F4] transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-stone-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl}
                    alt={item.alt}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span
                    className="font-serif-kr absolute left-3 top-3 rounded-lg px-2.5 py-1 text-xs font-bold text-white shadow-xs"
                    style={{ backgroundColor: primaryColor }}
                  >
                    STEP {item.step}
                  </span>
                </div>
                <div className="p-5">
                  <h4 className="font-serif-kr text-base font-bold text-stone-900">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-stone-600">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. 오프라인 직영 매장: 김주리 곤드레밥집 */}
      <section
        id="stores"
        className="border-t border-stone-300/80 bg-[#EFECE4] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <div className="mb-4 flex justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/logo-gondre-stacked.png"
                alt="Kim Jury Gondre Bapsang 2015 Guwol | 2021 Seogu"
                className="h-16 w-auto object-contain sm:h-20"
              />
            </div>
            <span
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-400/70 bg-[#FAF8F4] px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em]"
              style={{ color: primaryColor }}
            >
              <Leaf className="h-3.5 w-3.5" /> OFFLINE FLAGSHIP STORES
            </span>
            <h2 className="font-serif-kr mt-3 text-2xl font-bold text-stone-900 sm:text-3xl">
              {isEn
                ? 'Experience Our Brassware Korean Table In-Store'
                : '매장에서 직접 만나는 정갈한 한상차림'}
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-stone-600">
              {isEn
                ? 'Visit our Guwol and Seogu flagship restaurants in Incheon for freshly steamed gondre rice, daily kimchi, and signature main dishes.'
                : '인천 구월점·서구점 두 곳의 직영 매장에서 갓 지은 곤드레밥과 이재하김치, 특선 요리를 따뜻한 유기그릇 한상으로 즐기실 수 있습니다.'}
            </p>
          </div>

          {/* 한상차림 4종 갤러리 */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {hansangGallery.map((dish) => (
              <div
                key={dish.name}
                className="group flex flex-col overflow-hidden rounded-2xl border border-stone-300/90 bg-[#FAF8F4]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-stone-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={dish.imageUrl}
                    alt={dish.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span
                    className="absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white"
                    style={{ backgroundColor: '#B92B27' }}
                  >
                    {dish.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif-kr text-sm font-bold text-stone-900">
                      {dish.name}
                    </h3>
                    <span
                      className="shrink-0 text-xs font-bold"
                      style={{ color: primaryColor }}
                    >
                      {dish.price}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                    {dish.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 직영 2개 지점 안내 카드 */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {branchStores.map((store) => (
              <div
                key={store.name}
                className="rounded-3xl border border-stone-300 bg-[#FAF8F4] p-6 shadow-xs sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif-kr text-lg font-bold text-stone-900 sm:text-xl">
                    {store.name}
                  </h3>
                  <span
                    className="rounded-full px-3 py-1 text-[11px] font-bold text-white"
                    style={{ backgroundColor: primaryColor }}
                  >
                    {store.since}
                  </span>
                </div>
                <div className="mt-4 space-y-2 text-xs text-stone-700 sm:text-sm">
                  <p className="flex items-start gap-2">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: primaryColor }}
                    />
                    <span>{store.address}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone
                      className="h-4 w-4 shrink-0"
                      style={{ color: primaryColor }}
                    />
                    <span className="font-semibold text-stone-900">
                      {store.phone}
                    </span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: primaryColor }}
                    />
                    <span>{store.hours}</span>
                  </p>
                </div>
                <p className="mt-4 border-t border-stone-200 pt-3 text-xs text-stone-500">
                  {store.note}
                </p>
              </div>
            ))}
          </div>

          {/* 공식 채널 바로가기 */}
          <div className="mt-10 rounded-3xl border border-stone-300/90 bg-[#FAF8F4] p-6 sm:p-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif-kr text-base font-bold text-stone-900 sm:text-lg">
                {isEn ? 'Official Channels' : '공식 채널 바로가기'}
              </h3>
              <span className="text-xs text-stone-500">
                {isEn
                  ? 'Follow daily dispatch news and our brand stories'
                  : '실시간 출고 소식과 브랜드 이야기를 만나보세요'}
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {officialChannels.map((ch) => (
                <a
                  key={ch.name}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-stone-300/80 bg-white px-4 py-3.5 transition hover:border-stone-500 hover:shadow-xs"
                >
                  <div className="min-w-0 pr-3">
                    <span
                      className="inline-block rounded px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-white"
                      style={{ backgroundColor: primaryColor }}
                    >
                      {ch.badge}
                    </span>
                    <p className="mt-1.5 truncate text-sm font-semibold text-stone-900">
                      {ch.name}
                    </p>
                    <p className="truncate text-xs text-stone-500">{ch.desc}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-stone-400 transition group-hover:text-stone-900" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
