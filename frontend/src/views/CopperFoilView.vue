<script setup lang="ts">
import { ArrowRight } from "lucide-vue-next";
import PageHero from "@/components/PageHero.vue";
import CopperVisual from "@/components/CopperVisual.vue";
const foilProcess = [
  { label: "전해액 준비", text: "공정 조건에 맞는 전해액 공급" },
  { label: "드럼 전착", text: "회전 드럼 표면에 구리 형성" },
  { label: "전류 분포 제어", text: "폭 방향 두께·균일도 조건 검토" },
  { label: "박리·권취", text: "형성된 동박 분리 및 권취" },
  { label: "표면처리·검사", text: "용도에 맞는 처리 및 품질 확인" },
];
const roles = [
  {
    no: "01",
    en: "MAIN RECTIFIER",
    title: "메인 정류기",
    text: "전착 공정의 기본 전류를 공급하는 전원. 드럼과 전극, 생산 조건을 기준으로 필요한 출력 용량과 운전 안정성을 검토합니다.",
    tags: ["전착 전류 공급", "출력 용량", "운전 제어"],
  },
  {
    no: "02",
    en: "AUXILIARY RECTIFIER",
    title: "보조·분할 전극 정류기",
    text: "폭 방향의 전류 분포와 두께 보정을 위한 전원. 분할 전극 구성과 제어 단위를 공정 요구에 맞춰 협의합니다.",
    tags: ["분할 전극 제어", "전류 분포", "두께 보정"],
  },
  {
    no: "03",
    en: "SURFACE TREATMENT",
    title: "표면처리 정류기",
    text: "동박 표면처리 공정에 필요한 전원. 처리 목적과 욕조 조건, 요구 파형을 기준으로 출력 방식과 제어를 검토합니다.",
    tags: ["후속 처리 전원", "출력 파형", "설비 연계"],
  },
];
const stages = [
  {
    title: "요구 사양 정의",
    text: "공정 조건, 장비 범위와 검증 목표를 함께 정리합니다.",
  },
  {
    title: "설계·시험 검토",
    text: "전력·제어 구성과 시험 방법, 판정 기준을 협의합니다.",
  },
  {
    title: "파일럿 공동검증",
    text: "고객 조건에서 출력과 운전, 설비 연계를 확인합니다.",
  },
  {
    title: "적용·운영 협의",
    text: "검증 결과를 바탕으로 보완과 공급·지원 범위를 정합니다.",
  },
];
</script>
<template>
  <main id="main" tabindex="-1">
    <PageHero
      label="제박용 정류기"
      eyebrow="04 / COPPER FOIL SOLUTIONS"
      title="얇은 소재를 만드는,"
      accent="정밀한 전원의 가능성."
      description="산업용 전원 기술을 전해동박 공정으로 확장합니다. 실제 라인의 요구를 기준으로 설계와 고객 공동검증을 추진합니다."
    />
    <section class="container section-space foil-intro">
      <div>
        <span class="status-label">고객 공동검증 추진</span>
        <p class="eyebrow">ENGINEERING THE NEXT APPLICATION</p>
        <h2>전착부터 표면처리까지,<br />공정으로 연결되는 전원.</h2>
        <p class="muted">
          전해동박은 회전하는 드럼 표면에 구리를 전착해 얇은 박으로 만드는
          공정입니다. 목표 두께와 생산 조건에 맞는 전류 공급, 분포 제어와 후속
          표면처리 전원이 필요합니다.
        </p>
      </div>
      <figure class="foil-illustration">
        <CopperVisual />
        <figcaption>전해동박 롤을 표현한 공정 모티프 일러스트</figcaption>
      </figure>
    </section>
    <section class="soft-section section-space">
      <div class="container">
        <div class="section-heading">
          <div>
            <p class="eyebrow">UNDERSTANDING THE PROCESS</p>
            <h2>소재의 흐름을 따라,<br />전원의 역할을 찾습니다.</h2>
          </div>
          <p class="muted">
            설비 구성에 따라 공정 순서와<br />정류기 범위는 달라질 수 있습니다.
          </p>
        </div>
        <ol class="foil-process">
          <li v-for="(step, i) in foilProcess" :key="step.label">
            <div>
              <span>0{{ i + 1 }}</span
              ><ArrowRight v-if="i < foilProcess.length - 1" :size="17" />
            </div>
            <h3>{{ step.label }}</h3>
            <p>{{ step.text }}</p>
          </li>
        </ol>
        <p class="technical-note">
          공정 이해를 위한 개념 흐름입니다. 전류 분포 제어는 드럼 전착 과정에서
          함께 이루어집니다.
        </p>
      </div>
    </section>
    <section class="container section-space">
      <div class="section-heading">
        <div>
          <p class="eyebrow">THREE CONNECTED POWER ROLES</p>
          <h2>세 가지 역할,<br />하나의 공정 관점.</h2>
        </div>
      </div>
      <div class="rectifier-roles">
        <article v-for="role in roles" :key="role.no">
          <div class="role-number">{{ role.no }}</div>
          <div>
            <p class="eyebrow">{{ role.en }}</p>
            <h3>{{ role.title }}</h3>
          </div>
          <div>
            <p>{{ role.text }}</p>
            <div class="tag-row">
              <span v-for="tag in role.tags" :key="tag">{{ tag }}</span>
            </div>
          </div>
        </article>
      </div>
    </section>
    <section class="validation-section section-space">
      <div class="container">
        <div class="section-heading">
          <div>
            <p class="eyebrow">CO-DEVELOPMENT & VALIDATION</p>
            <h2>사양을 함께 정하고,<br />실제 조건에서 검증합니다.</h2>
          </div>
          <span class="status-label">개발·검증 협업 절차</span>
        </div>
        <div class="process-grid">
          <article v-for="(stage, i) in stages" :key="stage.title">
            <span>0{{ i + 1 }}</span>
            <h3>{{ stage.title }}</h3>
            <p>{{ stage.text }}</p>
          </article>
        </div>
        <div class="validation-bottom">
          <p>
            라인 조건과 검증 결과를 바탕으로 적용 가능성과 공급 사양을
            협의합니다.
          </p>
        </div>
      </div>
    </section>
    <section class="container section-space">
      <div class="two-column requirements">
        <div>
          <p class="eyebrow">START WITH YOUR LINE</p>
          <h2>설계의 출발점,<br />라인의 조건을 확인합니다.</h2>
          <p class="muted">
            모든 값이 확정되지 않아도 괜찮습니다.<br />확인 가능한 정보부터 함께
            검토합니다.
          </p>
        </div>
        <dl class="requirement-list">
          <div>
            <dt>드럼·전극</dt>
            <dd>드럼 폭·직경, 전극 배열과 분할 구성</dd>
          </div>
          <div>
            <dt>생산 조건</dt>
            <dd>목표 두께·폭, 라인 속도와 전해액 조건</dd>
          </div>
          <div>
            <dt>전원 사양</dt>
            <dd>필요 전압·전류, 출력 안정도 및 제어 요구</dd>
          </div>
          <div>
            <dt>설비 연계</dt>
            <dd>PLC·통신 방식, 냉각, 설치와 시험 환경</dd>
          </div>
        </dl>
      </div>
    </section>
  </main>
</template>
