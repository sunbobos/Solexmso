<script setup lang="ts">
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  Cpu,
  Activity,
  Radio,
  Wrench,
} from "lucide-vue-next";
import SiteHeader from "@/components/SiteHeader.vue";
import SiteFooter from "@/components/SiteFooter.vue";
import ConceptSwitcher from "@/components/ConceptSwitcher.vue";
import { asset, products, industries, process } from "@/data/company";
</script>

<template>
  <div class="concept concept-a">
    <ConceptSwitcher current="a" />
    <SiteHeader variant="a" />
    <main id="main">
      <section class="a-hero">
        <div class="a-hero-grid container">
          <div class="a-hero-copy">
            <p class="eyebrow">
              <span class="live-dot"></span> PRECISION POWER. PROVEN
              PARTNERSHIP.
            </p>
            <h1>산업의 정밀함,<br />전원에서<br /><em>시작됩니다.</em></h1>
            <p class="hero-description">
              공정을 이해하는 기술, 현장을 이어가는 신뢰.<br />설계부터
              유지보수까지, 쏠렉스의 전원 솔루션.
            </p>
            <a class="button button-blue" href="#products"
              >전원 솔루션 살펴보기 <ArrowUpRight :size="19" /></a
            ><a class="a-scroll" href="#about"
              ><ArrowDown :size="15" /> EXPLORE SOLEX</a
            >
          </div>
          <div class="a-hero-art">
            <div class="a-image-label">
              <span>ENGINEERED FOR YOUR PROCESS</span><span>01 — 03</span>
            </div>
            <div class="a-photo-frame">
              <img
                :src="asset('rectifier-installation')"
                alt="산업 현장에 설치된 정류기 캐비닛"
                width="599"
                height="425"
                fetchpriority="high"
              />
              <div class="photo-shade"></div>
              <span class="a-image-caption"
                >INDUSTRIAL RECTIFIER<br /><strong
                  >Power, under control.</strong
                ></span
              >
            </div>
            <div class="a-waveform">
              <div class="wave-label">
                <span>PRECISION CONTROL</span><span>DC / PULSE / REVERSE</span>
              </div>
              <svg viewBox="0 0 580 90" aria-hidden="true">
                <defs>
                  <pattern
                    id="wave-grid-a"
                    width="29"
                    height="22.5"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M29 0H0V22.5"
                      fill="none"
                      stroke="#344a5c"
                      stroke-width=".5"
                    />
                  </pattern>
                </defs>
                <rect width="580" height="90" fill="url(#wave-grid-a)" />
                <path
                  d="M0 62H38V18H94V62H142V18H198V62H246V18H302V62H350V18H406V62H454V18H510V62H580"
                  stroke="#76b7dc"
                  fill="none"
                  stroke-width="2"
                /></svg
              ><small>공정에 맞춘 출력 파형 제어</small>
            </div>
          </div>
        </div>
        <div class="a-hero-rail container">
          <span>BUILT ON EXPERIENCE</span>
          <div>
            <strong>2013<span>년</span></strong
            ><span>사업 시작</span>
          </div>
          <div>
            <strong>IGBT <span>&</span> SCR</strong
            ><span>산업용 전원 기술</span>
          </div>
          <div>
            <strong>End-to-End</strong><span>설계 · 공급 · 유지보수</span>
          </div>
        </div>
      </section>
      <section id="about" class="a-about container section-space">
        <p class="eyebrow">01 / ABOUT SOLEX</p>
        <div class="two-column">
          <h2>좋은 전원은<br />공정의 차이를 만듭니다.</h2>
          <div>
            <p class="body-large">
              작은 전류의 정밀함부터<br />대전력 설비의 안정적인 운전까지.
            </p>
            <p class="muted">
              쏠렉스는 다양한 산업 현장의 요구에 맞춰 정류기와 전원 제어
              솔루션을 개발·공급합니다. 고객의 설비를 이해하고, 운전 이후의
              관리까지 함께합니다.
            </p>
            <div class="inline-milestones">
              <span><b>2013</b> REXCORE 설립</span
              ><ArrowRight :size="18" /><span><b>2018</b> SOLEX 법인전환</span>
            </div>
          </div>
        </div>
      </section>
      <section id="products" class="a-products section-space">
        <div class="container">
          <div class="section-heading">
            <div>
              <p class="eyebrow">02 / POWER SOLUTIONS</p>
              <h2>공정에 맞는 전원,<br />하나의 파트너.</h2>
            </div>
            <p class="muted">
              출력 방식과 부하 조건에 따라<br />가장 적합한 구성을 함께
              설계합니다.
            </p>
          </div>
          <div class="product-grid">
            <article
              v-for="(product, i) in products"
              :key="product.id"
              class="a-product"
            >
              <div class="product-image">
                <span class="product-index">0{{ i + 1 }}</span
                ><img
                  :src="asset(product.image)"
                  :alt="product.short"
                  loading="lazy"
                />
              </div>
              <div class="a-product-info">
                <span class="eyebrow">{{ product.label }}</span>
                <h3>{{ product.short }}</h3>
                <p>{{ product.description }}</p>
                <RouterLink
                  :to="{ path: '/solutions', query: { category: product.id } }"
                  >제품 자세히 보기 <ArrowUpRight :size="18"
                /></RouterLink>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section id="industries" class="a-industries container section-space">
        <div class="section-heading">
          <div>
            <p class="eyebrow">03 / INDUSTRIES</p>
            <h2>다양한 산업에,<br />변함없는 정밀함.</h2>
          </div>
          <RouterLink to="/industries" class="text-link"
            >내 공정에 맞는 솔루션 <ArrowUpRight :size="18"
          /></RouterLink>
        </div>
        <div class="industry-grid">
          <a
            v-for="(industry, i) in industries"
            :key="industry.no"
            :href="i === 2 ? '#foil' : '#products'"
            class="industry-item"
            ><component
              :is="[Cpu, Activity, Radio, Wrench][i]"
              :size="28"
              :stroke-width="1.3" /><span class="eyebrow">{{
              industry.en
            }}</span>
            <h3>{{ industry.title }}</h3>
            <p>{{ industry.description }}</p>
            <ArrowUpRight class="industry-arrow" :size="20"
          /></a>
        </div>
      </section>
      <section id="foil" class="a-foil">
        <div class="container two-column">
          <div>
            <p class="eyebrow">NEXT APPLICATION / COPPER FOIL</p>
            <h2>다음 공정을 향한<br />새로운 가능성.</h2>
          </div>
          <div>
            <span class="status-label">고객 공동검증 추진</span>
            <h3>전해동박용 정류기 솔루션</h3>
            <p>
              메인 정류기, 두께 보정용 보조 정류기, 표면처리 전원까지. 실제 라인
              조건을 바탕으로 설계와 검증을 함께 추진합니다.
            </p>
            <RouterLink to="/copper-foil" class="text-link"
              >제박용 정류기 살펴보기 <ArrowUpRight :size="18"
            /></RouterLink>
          </div>
        </div>
      </section>
      <section id="technology" class="container section-space">
        <div class="section-heading">
          <div>
            <p class="eyebrow">04 / ENGINEERING & SERVICE</p>
            <h2>전원을 만드는 기술.<br />현장을 지키는 책임.</h2>
          </div>
          <p class="muted">
            DSP 기반 제어 · 현장 통신 연계<br />CC-Link / DeviceNet / Modbus /
            Profibus
          </p>
        </div>
        <div class="process-grid">
          <article v-for="step in process" :key="step.no">
            <span>{{ step.no }}</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.description }}</p>
          </article>
        </div>
      </section>
    </main>
    <SiteFooter variant="a" />
  </div>
</template>
