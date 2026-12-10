<script setup lang="ts">
import { ArrowUpRight, Target, Settings2, Handshake } from "lucide-vue-next";
import PageHero from "@/components/PageHero.vue";
import RelatedLink from "@/components/RelatedLink.vue";
import { asset, process } from "@/data/company";
const values = [
  {
    icon: Target,
    title: "공정에서 출발합니다",
    text: "제품을 정하기 전에 부하와 운전 조건을 듣습니다. 필요한 출력과 제어 방식을 함께 정의합니다.",
  },
  {
    icon: Settings2,
    title: "현장에 맞게 연결합니다",
    text: "전력부뿐 아니라 제어, 통신, 냉각과 설치 환경을 함께 검토해 하나의 전원 솔루션으로 구성합니다.",
  },
  {
    icon: Handshake,
    title: "운영까지 함께합니다",
    text: "공급 이후의 점검과 기술지원을 이어갑니다. 축적한 장비 이력은 진단과 개선의 기준이 됩니다.",
  },
];
</script>
<template>
  <main id="main" tabindex="-1">
    <PageHero
      label="회사소개"
      eyebrow="01 / ABOUT SOLEX"
      title="좋은 전원을 넘어,"
      accent="함께하는 기술 파트너."
      description="쏠렉스는 산업용 전원의 설계·공급부터 제어와 유지보수까지, 고객의 공정을 함께 이해하고 연결합니다."
    />
    <section class="container section-space company-intro">
      <figure class="engineering-photo">
        <img
          :src="asset('control-system')"
          alt="정류기와 모니터링 장비가 구성된 쏠렉스 전원 제어 시스템"
          width="552"
          height="425"
        />
        <figcaption>
          <span>SOLEX ENGINEERING</span><span>전원과 제어를 하나로</span>
        </figcaption>
      </figure>
      <div class="intro-copy">
        <p class="eyebrow">POWER SOLUTION PROVIDER</p>
        <h2>공정을 이해할 때,<br />전원의 답이 보입니다.</h2>
        <p class="body-large">
          작은 전류의 정밀함부터<br />대전력 설비의 안정적인 운전까지.
        </p>
        <p class="muted">
          쏠렉스는 IGBT와 SCR 기반의 산업용 정류기, 다양한 출력 방식과 제어
          솔루션을 개발·공급합니다. 전자부품과 표면처리, 특수 산업 현장의 요구를
          제품과 서비스에 담습니다.
        </p>
        <RouterLink to="/solutions" class="text-link"
          >제품·솔루션 살펴보기 <ArrowUpRight :size="18"
        /></RouterLink>
      </div>
    </section>
    <section class="soft-section section-space">
      <div class="container">
        <div class="section-heading">
          <div>
            <p class="eyebrow">OUR APPROACH</p>
            <h2>기술의 기준은,<br />언제나 고객의 현장.</h2>
          </div>
          <p class="muted">
            설계부터 운전 이후까지 이어지는<br />쏠렉스의 세 가지 약속입니다.
          </p>
        </div>
        <div class="value-grid">
          <article v-for="(value, i) in values" :key="value.title">
            <div class="value-top">
              <component :is="value.icon" :size="30" :stroke-width="1.4" /><span
                >0{{ i + 1 }}</span
              >
            </div>
            <h3>{{ value.title }}</h3>
            <p>{{ value.text }}</p>
          </article>
        </div>
      </div>
    </section>
    <section class="container section-space history-section">
      <div>
        <p class="eyebrow">OUR FOUNDATION</p>
        <h2>경험을 쌓고,<br />가능성을 넓힙니다.</h2>
        <p class="muted">
          REXCORE에서 시작한 산업용 전원 사업은<br />SOLEX로 이어지고 있습니다.
        </p>
      </div>
      <ol class="timeline">
        <li>
          <span>2013</span>
          <div>
            <h3>REXCORE 설립</h3>
            <p>산업용 전원 사업의 출발.</p>
          </div>
        </li>
        <li>
          <span>2018</span>
          <div>
            <h3>SOLEX 법인전환</h3>
            <p>고객 공정에 맞춘 전원 솔루션과 기술지원의 기반 확장.</p>
          </div>
        </li>
        <li>
          <span>NEXT</span>
          <div>
            <h3>새로운 공정으로의 확장</h3>
            <p>
              전해동박용 메인·보조·표면처리 정류기의 개발과 고객 공동검증 추진.
            </p>
            <RouterLink to="/copper-foil" class="text-link"
              >제박용 정류기 <ArrowUpRight :size="16"
            /></RouterLink>
          </div>
        </li>
      </ol>
    </section>
    <section class="border-section">
      <div class="container section-space">
        <p class="eyebrow">ONE CONNECTED PROCESS</p>
        <h2>한 번의 공급에서,<br />지속적인 파트너십으로.</h2>
        <div class="process-grid">
          <article v-for="step in process" :key="step.no">
            <span>{{ step.no }}</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.description }}</p>
          </article>
        </div>
        <div class="related-grid">
          <RelatedLink
            to="/technology"
            eyebrow="TECHNOLOGY & QUALITY"
            title="기술로 확인하는 신뢰"
            description="제어, 계측, 시험 역량을 확인하세요."
          /><RelatedLink
            to="/service"
            eyebrow="SERVICE & SUPPORT"
            title="운전을 이어가는 지원"
            description="예방점검부터 진단·개조까지 함께합니다."
          />
        </div>
      </div>
    </section>
  </main>
</template>
