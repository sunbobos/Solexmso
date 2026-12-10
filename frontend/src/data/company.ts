export const asset = (name: string) =>
  `${import.meta.env.BASE_URL}images/${name}.webp`;
export const company = {
  name: "쏠렉스",
  englishName: "SOLEX CO., LTD",
  established: "2013",
  incorporated: "2018",
  contacts: {
    phones: [
      { label: "+82-2-483-8152", href: "tel:+8224838152" },
      { label: "+82-70-7653-7158", href: "tel:+827076537158" },
    ],
    fax: "+82-2-6338-3882",
    mobile: { label: "+82-10-2966-7158", href: "tel:+821029667158" },
    email: "rexcore@naver.com",
  },
};
export const products = [
  {
    id: "dc",
    label: "DC / IGBT",
    title: "안정적인 공정을 위한 DC 전원",
    short: "DC 정류기",
    image: "igbt-rectifier",
    description:
      "소용량 정밀 전원부터 중·대용량 산업용 전원까지, 공정과 설치 환경에 맞는 형태로 구성합니다.",
    features: [
      "Rack · Vertical · Stand 구성",
      "전류·전압 및 통전시간 제어",
      "메모리 운전 및 외부제어 연계",
    ],
  },
  {
    id: "pulse",
    label: "PULSE / REVERSE",
    title: "파형으로 제어하는 표면 품질",
    short: "Pulse · Reverse 정류기",
    image: "pulse-rectifier",
    description:
      "표면처리 공정의 요구에 맞춰 Pulse와 Pulse Reverse 파형, 운전 조건과 제어 방식을 협의합니다.",
    features: [
      "Pulse · Pulse Reverse 출력",
      "공정별 파형·주파수 사양 협의",
      "설비 조건에 따른 병렬 운전",
    ],
  },
  {
    id: "scr",
    label: "SCR POWER",
    title: "다양한 산업을 위한 대전력 전원",
    short: "SCR 정류기",
    image: "scr-rectifier",
    description:
      "Thyristor 기반의 산업용 정류기로, 고객 설비의 전력 용량과 부하 조건에 맞춘 전원 솔루션을 제공합니다.",
    features: [
      "저전압·대전류 공정 대응",
      "부하 조건별 주문 설계",
      "냉각·보호 및 유지보수 고려",
    ],
  },
  {
    id: "modular",
    label: "RACK / MODULAR",
    title: "모듈을 쌓아 맞추는 랙 타입 전원",
    short: "랙 타입 모듈형 정류기",
    image: "rack-modular-rectifier",
    description:
      "정류 모듈을 랙에 다단으로 조합해 필요한 출력을 구성합니다. 제어기와 계측기, 차단기·퓨즈를 하나의 캐비닛에 통합한 형태입니다.",
    features: [
      "다단 모듈 병렬 구성",
      "랙 일체형 제어기·계측기",
      "차단기·퓨즈·CT 보호 회로",
    ],
  },
];
export const industries = [
  {
    no: "01",
    title: "PCB · 반도체",
    en: "Electronics",
    description: "도금과 표면처리 공정에 맞춘 정밀 전원 및 통신 연계",
  },
  {
    no: "02",
    title: "MLCC · 표면처리",
    en: "Surface treatment",
    description: "전자부품·그라비아·아노다이징의 다양한 공정 조건 대응",
  },
  {
    no: "03",
    title: "전해동박",
    en: "Copper foil",
    description: "메인·보조·표면처리 정류기의 고객 공동검증 추진",
  },
  {
    no: "04",
    title: "특수 산업 · 연구",
    en: "Special applications",
    description: "수처리·자원 회수·연구개발을 위한 맞춤형 전원",
  },
];
export const process = [
  {
    no: "01",
    title: "공정 이해",
    description: "부하 조건, 출력 사양, 현장 인터페이스를 함께 확인합니다.",
  },
  {
    no: "02",
    title: "맞춤 설계",
    description: "전력부부터 제어·냉각·보호까지 공정에 맞게 구성합니다.",
  },
  {
    no: "03",
    title: "시험·공급",
    description: "요구 사양에 따른 시험과 설치·시운전을 진행합니다.",
  },
  {
    no: "04",
    title: "운영 지원",
    description: "예방점검, 이력 관리, 진단·개조로 설비 운영을 지원합니다.",
  },
];
