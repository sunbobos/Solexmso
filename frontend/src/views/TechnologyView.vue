<script setup lang="ts">
import { Cpu, Network, SlidersHorizontal, ArrowUpRight } from "lucide-vue-next";
import PageHero from "@/components/PageHero.vue";
import WaveformExplorer from "@/components/WaveformExplorer.vue";
import { asset } from "@/data/company";
const controls = [
  {
    icon: Cpu,
    title: "DSP 기반 제어",
    text: "운전 조건에 맞춘 전류·전압 제어와 파형 구성을 검토합니다.",
  },
  {
    icon: SlidersHorizontal,
    title: "단계·메모리 운전",
    text: "공정별 설정과 운전 패턴을 저장하고 반복 운전에 활용합니다.",
  },
  {
    icon: Network,
    title: "원격 제어·모니터링",
    text: "상위 설비의 제어 신호와 PC 모니터링을 현장 요구에 맞게 연계합니다.",
  },
];
const tests = [
  {
    title: "파형·출력 확인",
    equipment: "오실로스코프 · 전류 프로브",
    purpose: "운전 조건에 따른 출력 파형과 전류 특성 확인",
  },
  {
    title: "전기 특성 계측",
    equipment: "LCR 미터 · 멀티미터",
    purpose: "부품과 회로의 전기적 특성 확인",
  },
  {
    title: "부하 시험",
    equipment: "부하 시험용 장치",
    purpose: "협의한 부하 조건에서 출력과 운전 상태 확인",
  },
  {
    title: "현장 연계 확인",
    equipment: "제어 · 모니터링 구성",
    purpose: "제어 신호, 통신과 상태 표시의 연동 확인",
  },
];
</script>
<template>
  <main id="main" tabindex="-1">
    <PageHero
      label="기술·품질"
      eyebrow="05 / TECHNOLOGY & QUALITY"
      title="정밀함을 설계하고,"
      accent="조건으로 확인합니다."
      description="전력부, 제어와 통신, 시험·계측까지. 요구 사양을 명확히 하고 확인 가능한 기준으로 전원의 완성도를 높입니다."
    />
    <section class="container section-space waveform-section">
      <div>
        <p class="eyebrow">POWER, UNDER CONTROL</p>
        <h2>공정에 맞는<br />출력 파형의 선택.</h2>
        <p class="muted">
          연속적인 직류부터 Pulse와 Pulse Reverse까지. 출력 방식은 처리 대상과
          공정 목적을 기준으로 결정합니다.
        </p>
        <p class="muted">
          AC/DC 중첩 등 별도 출력 방식도 적용 조건을 확인한 후 협의합니다.
        </p>
        <RouterLink to="/solutions" class="text-link"
          >제품군 살펴보기 <ArrowUpRight :size="18"
        /></RouterLink>
      </div>
      <WaveformExplorer />
    </section>
    <section class="soft-section section-space">
      <div class="container">
        <div class="section-heading">
          <div>
            <p class="eyebrow">CONTROL & CONNECTIVITY</p>
            <h2>전원의 제어를,<br />설비의 흐름과 연결합니다.</h2>
          </div>
        </div>
        <div class="value-grid">
          <article v-for="control in controls" :key="control.title">
            <component :is="control.icon" :size="29" :stroke-width="1.4" />
            <h3>{{ control.title }}</h3>
            <p>{{ control.text }}</p>
          </article>
        </div>
        <div class="protocol-strip">
          <div>
            <p class="eyebrow">INDUSTRIAL INTERFACES</p>
            <h3>현장 통신 연계</h3>
          </div>
          <div>
            <div class="protocols">
              <span>CC-Link</span><span>DeviceNet</span><span>Modbus</span
              ><span>Profibus</span>
            </div>
            <p>
              통신 지원과 데이터·신호 범위는 모델 및 상위 설비 조건에 따라
              협의합니다.
            </p>
          </div>
        </div>
      </div>
    </section>
    <section class="container section-space">
      <div class="section-heading">
        <div>
          <p class="eyebrow">MEASUREMENT & VERIFICATION</p>
          <h2>확인할 수 있는 기준으로,<br />시험을 준비합니다.</h2>
        </div>
        <p class="muted">
          요구 출력과 운전 조건을 기준으로<br />시험 항목과 판정 방법을
          정합니다.
        </p>
      </div>
      <div
        class="test-table"
        role="region"
        aria-label="시험과 계측 역량"
        tabindex="0"
      >
        <table>
          <caption class="sr-only">
            시험 목적별 계측 장비와 확인 내용
          </caption>
          <thead>
            <tr>
              <th scope="col">확인 항목</th>
              <th scope="col">장비·구성</th>
              <th scope="col">주요 내용</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="test in tests" :key="test.title">
              <th scope="row">{{ test.title }}</th>
              <td>{{ test.equipment }}</td>
              <td>{{ test.purpose }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="technical-note">
        시험 항목과 수치 기준은 제품 및 고객 요구 사양에 따라 정합니다.
      </p>
    </section>
    <section class="quality-section">
      <div class="container quality-grid">
        <figure>
          <img
            :src="asset('control-system')"
            alt="쏠렉스 정류기 및 제어·모니터링 장비 구성"
            loading="lazy"
            width="552"
            height="425"
          />
        </figure>
        <div>
          <p class="eyebrow">FROM REQUIREMENTS TO OPERATION</p>
          <h2>설계의 기준이<br />운영의 기준이 되도록.</h2>
          <ol class="quality-steps">
            <li>
              <span>01</span>
              <div>
                <h3>요구 조건 정리</h3>
                <p>출력·부하·제어·설치 조건을 함께 정의합니다.</p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <h3>시험 항목 협의</h3>
                <p>확인할 항목, 측정 조건과 판정 기준을 정합니다.</p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <h3>시험·현장 확인</h3>
                <p>설정과 출력, 통신 및 시운전 상태를 확인합니다.</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  </main>
</template>
