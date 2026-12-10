<script setup lang="ts">
import { ref } from "vue";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  Plus,
  Minus,
  MoveDown,
} from "lucide-vue-next";
import SiteHeader from "@/components/SiteHeader.vue";
import SiteFooter from "@/components/SiteFooter.vue";
import ConceptSwitcher from "@/components/ConceptSwitcher.vue";
import { asset, products, industries, process } from "@/data/company";
const selected = ref(0);
const expanded = ref<number | null>(0);
const selectTab = (event: KeyboardEvent, index: number) => {
  let next = index;
  if (event.key === "ArrowRight") next = (index + 1) % products.length;
  else if (event.key === "ArrowLeft")
    next = (index + products.length - 1) % products.length;
  else if (event.key === "Home") next = 0;
  else if (event.key === "End") next = products.length - 1;
  else return;
  event.preventDefault();
  selected.value = next;
  document.getElementById(`product-tab-${next}`)?.focus();
};
</script>

<template>
  <div class="concept concept-b">
    <ConceptSwitcher current="b" /><SiteHeader variant="b" />
    <main id="main">
      <section class="b-hero container">
        <div class="b-hero-copy">
          <p class="eyebrow">
            <span class="square-dot"></span> SOLEX · INDUSTRIAL POWER SOLUTIONS
          </p>
          <h1>필요한 전원,<br />정확한 <span>솔루션.</span></h1>
          <p class="hero-description">
            복잡한 공정 조건을 명확한 해답으로.<br />산업용 정류기부터 제어와
            유지보수까지 함께합니다.
          </p>
          <a href="#products" class="button button-ink"
            >제품·솔루션 찾기 <ArrowUpRight :size="18"
          /></a>
          <div class="b-hero-note">
            <span>SINCE <b>2013</b></span
            ><span>고객의 공정에서<br />출발하는 전원 기술</span>
          </div>
        </div>
        <div class="b-hero-visual">
          <div class="b-visual-grid"></div>
          <span class="b-power-word">POWER</span
          ><img
            :src="asset('igbt-rectifier')"
            alt="IGBT 정류기 전면 및 측면"
            class="b-main-product"
            width="346"
            height="308"
            fetchpriority="high"
          /><span class="b-image-tag"
            >IGBT RECTIFIER <ArrowUpRight :size="16"
          /></span>
          <div class="b-visual-caption">
            <span>정밀하게 제어하고.<br />안정적으로 공급합니다.</span
            ><MoveDown :size="27" :stroke-width="1" />
          </div>
        </div>
      </section>
      <div class="b-solution-links container">
        <a href="#products"
          ><span>01</span><strong>산업용 정류기</strong
          ><ArrowUpRight :size="20" /></a
        ><a href="#technology"
          ><span>02</span><strong>제어·모니터링</strong
          ><ArrowUpRight :size="20" /></a
        ><a href="#foil"
          ><span>03</span><strong>제박용 전원</strong
          ><ArrowUpRight :size="20" /></a
        ><a href="#service"
          ><span>04</span><strong>유지보수·기술지원</strong
          ><ArrowUpRight :size="20"
        /></a>
      </div>
      <section id="products" class="container section-space b-products">
        <div class="section-heading">
          <div>
            <p class="eyebrow">FIND YOUR POWER</p>
            <h2>어떤 전원이 필요하신가요?</h2>
          </div>
          <p class="muted">
            출력 방식부터 살펴보세요.<br />상세 사양은 공정 조건에 맞춰
            협의합니다.
          </p>
        </div>
        <div class="product-tabs" role="tablist" aria-label="정류기 종류">
          <button
            v-for="(product, index) in products"
            :id="`product-tab-${index}`"
            :key="product.id"
            type="button"
            role="tab"
            :aria-selected="selected === index"
            :aria-controls="`product-panel-${index}`"
            :tabindex="selected === index ? 0 : -1"
            :class="{ active: selected === index }"
            @click="selected = index"
            @keydown="selectTab($event, index)"
          >
            {{ product.short }}<ArrowUpRight :size="16" />
          </button>
        </div>
        <div
          v-for="(product, index) in products"
          v-show="selected === index"
          :id="`product-panel-${index}`"
          :key="product.id"
          class="b-product-detail"
          role="tabpanel"
          :aria-labelledby="`product-tab-${index}`"
          tabindex="0"
        >
          <div class="b-product-photo">
            <span>{{ product.label }}</span
            ><img
              :src="asset(product.image)"
              :alt="product.short"
              loading="lazy"
            />
          </div>
          <div class="b-product-description">
            <span class="eyebrow">{{ product.label }}</span>
            <h3>{{ product.title }}</h3>
            <p>{{ product.description }}</p>
            <ul>
              <li v-for="feature in product.features" :key="feature">
                <Check :size="17" />{{ feature }}
              </li>
            </ul>
            <RouterLink
              :to="{ path: '/solutions', query: { category: product.id } }"
              class="text-link"
              >제품 자세히 보기 <ArrowUpRight :size="19"
            /></RouterLink>
          </div>
        </div>
      </section>
      <section id="industries" class="b-industries section-space">
        <div class="container two-column">
          <div>
            <p class="eyebrow">MADE FOR YOUR INDUSTRY</p>
            <h2>공정은 달라도,<br />좋은 전원의 기준은<br />같으니까.</h2>
            <p class="muted">
              부하 특성과 생산 조건을 고려해<br />산업별로 적합한 솔루션을
              제안합니다.
            </p>
          </div>
          <div class="industry-accordion">
            <article
              v-for="(industry, index) in industries"
              :key="industry.no"
              :class="{ expanded: expanded === index }"
            >
              <button
                :aria-expanded="expanded === index"
                :aria-controls="`industry-${index}`"
                @click="expanded = expanded === index ? null : index"
              >
                <span>{{ industry.no }}</span>
                <h3>{{ industry.title }}</h3>
                <Minus v-if="expanded === index" :size="20" /><Plus
                  v-else
                  :size="20"
                />
              </button>
              <div
                v-show="expanded === index"
                :id="`industry-${index}`"
                class="accordion-content"
              >
                <p>{{ industry.description }}</p>
                <a :href="index === 2 ? '#foil' : '#products'"
                  >솔루션 살펴보기 <ArrowRight :size="15"
                /></a>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section id="about" class="container section-space b-about">
        <div class="b-about-photo">
          <img
            :src="asset('control-system')"
            alt="쏠렉스 정류기와 현장 제어 시스템"
            width="552"
            height="425"
            loading="lazy"
          /><span>FROM ENGINEERING TO OPERATION</span>
        </div>
        <div>
          <p class="eyebrow">YOUR POWER PARTNER</p>
          <h2>장비를 넘어,<br />오래 함께할 파트너.</h2>
          <p class="muted">
            2013년 REXCORE로 시작해 2018년 SOLEX로 법인전환한 쏠렉스. 다양한
            산업용 정류기 개발 경험을 바탕으로 고객 설비의 시작과 운영을
            함께합니다.
          </p>
          <div class="b-about-points">
            <span><b>설계</b>공정 요구에 맞춘 구성</span
            ><span><b>공급</b>시험·설치·시운전</span
            ><span><b>관리</b>예방점검과 기술지원</span>
          </div>
        </div>
      </section>
      <section id="technology" class="b-tech container">
        <div>
          <p class="eyebrow">CONNECTED CONTROL</p>
          <h2>현장과 연결되는 전원.</h2>
          <p>
            DSP 제어와 PC 모니터링, 다양한 산업용 통신 방식으로<br />기존
            설비와의 연결을 지원합니다.
          </p>
        </div>
        <div class="protocol-list">
          <span>CC-Link</span><span>DeviceNet</span><span>Modbus</span
          ><span>Profibus</span>
        </div>
      </section>
      <section id="foil" class="b-foil container">
        <span class="status-label">고객 공동검증 추진</span>
        <h3>전해동박 공정에도, 쏠렉스의 전원 기술.</h3>
        <p>
          메인·보조·표면처리 정류기를 실제 라인 조건에 맞춰 검증하고
          제품화합니다.
        </p>
        <RouterLink to="/copper-foil" class="text-link"
          >제박용 정류기 살펴보기 <ArrowUpRight :size="17"
        /></RouterLink>
      </section>
      <section id="service" class="container section-space">
        <p class="eyebrow">WITH YOU, EVERY STEP</p>
        <h2>공정 이해부터 현장 운영까지.</h2>
        <div class="process-grid">
          <article v-for="step in process" :key="step.no">
            <span>{{ step.no }}</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.description }}</p>
          </article>
        </div>
      </section>
    </main>
    <SiteFooter variant="b" />
  </div>
</template>
