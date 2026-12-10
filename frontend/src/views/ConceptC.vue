<script setup lang="ts">
import { ArrowUpRight, ArrowDownRight, ArrowRight } from "lucide-vue-next";
import SiteHeader from "@/components/SiteHeader.vue";
import SiteFooter from "@/components/SiteFooter.vue";
import ConceptSwitcher from "@/components/ConceptSwitcher.vue";
import CopperVisual from "@/components/CopperVisual.vue";
import { asset, products, industries, process } from "@/data/company";
</script>

<template>
  <div class="concept concept-c">
    <ConceptSwitcher current="c" /><SiteHeader variant="c" />
    <main id="main">
      <section class="c-hero container">
        <div class="c-hero-top">
          <span class="eyebrow">PRECISION POWER FOR WHAT’S NEXT</span
          ><span class="eyebrow">POWER ENGINEERING · EST. 2013</span>
        </div>
        <div class="c-hero-main">
          <div class="c-hero-copy">
            <h1>Powering<br /><em>the next.</em></h1>
            <h2>산업의 다음을 만드는 전원.</h2>
            <p>
              정밀한 전류가 소재의 가능성이 되고,<br />안정적인 전원이 산업의
              내일이 됩니다.
            </p>
            <a href="#foil" class="button button-copper"
              >다음 가능성 살펴보기 <ArrowUpRight :size="19"
            /></a>
          </div>
          <div class="c-hero-art">
            <span class="c-element-number"
              >29<span>Cu</span><small>COPPER</small></span
            ><CopperVisual />
            <div class="c-art-caption">
              <span>전해동박 공정 모티프</span
              ><span>ENERGY → MATERIAL → POSSIBILITY</span>
            </div>
          </div>
        </div>
        <div class="c-hero-bottom">
          <span>SOLEX / POWER SOLUTION PROVIDER</span
          ><a href="#about">OUR STORY <ArrowDownRight :size="22" /></a
          ><span>정밀한 기술로, 더 넓은 가능성으로.</span>
        </div>
      </section>
      <section id="about" class="c-intro container section-space">
        <p class="eyebrow">01 — THE FOUNDATION</p>
        <div class="c-intro-text">
          <h2>
            산업을 움직이는 힘.<br />그 시작에 <span>쏠렉스가 있습니다.</span>
          </h2>
          <p>
            2013년부터 이어온 산업용 정류기 개발·공급 경험.<br />우리는 고객의
            공정을 이해하고, 정밀한 전원 기술과<br class="desktop-break" />
            현장 서비스로 더 나은 운영을 함께 만듭니다.
          </p>
          <span class="c-history"
            >2013 REXCORE 설립 <ArrowRight :size="15" /> 2018 SOLEX
            법인전환</span
          >
        </div>
      </section>
      <section id="foil" class="c-foil">
        <div class="container">
          <div class="c-foil-header">
            <p class="eyebrow">02 — THE NEXT MATERIAL</p>
            <span class="status-label">고객 공동검증 추진</span>
          </div>
          <div class="two-column">
            <div>
              <span class="c-display-number">Cu<span>29</span></span>
              <h2>얇은 소재에 담긴,<br />커다란 가능성.</h2>
            </div>
            <div class="c-foil-description">
              <p class="eyebrow">ELECTROLYTIC COPPER FOIL</p>
              <h3>전해동박을 위한 정밀 전원.</h3>
              <p>
                배터리와 PCB에 사용되는 전해동박. 연속 전착 공정에서는 안정적인
                전류 공급과 공정 조건에 맞춘 제어가 중요합니다.
              </p>
              <p>
                쏠렉스는 메인 정류기부터 보조·표면처리 전원까지, 고객 라인과의
                공동검증을 통해 적용 범위를 넓혀갑니다.
              </p>
              <RouterLink to="/copper-foil" class="text-link"
                >제박용 정류기 살펴보기 <ArrowUpRight :size="20"
              /></RouterLink>
            </div>
          </div>
          <div class="c-foil-steps">
            <span><b>01</b> 공정 조건 확인</span><ArrowRight :size="18" /><span
              ><b>02</b> 맞춤 사양 설계</span
            ><ArrowRight :size="18" /><span><b>03</b> 시험·공동검증</span
            ><ArrowRight :size="18" /><span><b>04</b> 적용·운영 지원</span>
          </div>
        </div>
      </section>
      <section id="products" class="container section-space c-products">
        <div class="section-heading">
          <div>
            <p class="eyebrow">03 — OUR SOLUTIONS</p>
            <h2>가능성을 현실로 만드는<br />전원 솔루션.</h2>
          </div>
          <p class="muted">
            산업용 정류기와 제어 기술.<br />공정에 맞게, 유연하게.
          </p>
        </div>
        <div class="c-products-list">
          <article v-for="(product, index) in products" :key="product.id">
            <span class="c-product-no">0{{ index + 1 }}</span>
            <div class="c-product-title">
              <span class="eyebrow">{{ product.label }}</span>
              <h3>{{ product.short }}</h3>
            </div>
            <img
              :src="asset(product.image)"
              :alt="product.short"
              loading="lazy"
            />
            <p>{{ product.description }}</p>
            <RouterLink
              :to="{ path: '/solutions', query: { category: product.id } }"
              :aria-label="`${product.short} 자세히 보기`"
              class="circle-arrow"
              ><ArrowUpRight :size="24"
            /></RouterLink>
          </article>
        </div>
      </section>
      <section id="industries" class="c-industry-section">
        <div class="container">
          <div class="section-heading">
            <div>
              <p class="eyebrow">04 — BEYOND ONE INDUSTRY</p>
              <h2>기술은 깊게.<br />가능성은 넓게.</h2>
            </div>
            <p>
              다양한 현장에서 쌓은 경험을<br />새로운 공정의 해답으로
              연결합니다.
            </p>
          </div>
          <div class="c-industry-grid">
            <a
              v-for="industry in industries"
              :key="industry.no"
              :href="industry.no === '03' ? '#foil' : '#products'"
              ><span>{{ industry.no }} / {{ industry.en }}</span>
              <h3>{{ industry.title }}</h3>
              <ArrowUpRight :size="23"
            /></a>
          </div>
        </div>
      </section>
      <section id="technology" class="container section-space c-service">
        <p class="eyebrow">05 — A LASTING PARTNERSHIP</p>
        <div class="two-column">
          <h2>설계의 순간부터,<br />가동의 매일에 이르기까지.</h2>
          <p class="muted">
            DSP 제어와 산업용 통신, 예방점검과 진단·개조.<br />쏠렉스의 기술은
            제품을 납품한 후에도 계속됩니다.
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
    <SiteFooter variant="c" />
  </div>
</template>
