<script setup lang="ts">
import { ArrowUp, Phone, Printer, Smartphone, Mail } from "lucide-vue-next";
import BrandLogo from "./BrandLogo.vue";
import { company } from "@/data/company";
import { navigation } from "@/data/site";
</script>
<template>
  <footer class="public-footer">
    <div class="container">
      <div class="public-footer-top">
        <div>
          <BrandLogo />
          <p>공정을 이해하는 기술.<br />현장을 이어가는 신뢰.</p>
        </div>
        <nav aria-label="하단 메뉴">
          <RouterLink v-for="item in navigation" :key="item.to" :to="item.to">{{
            item.label
          }}</RouterLink>
        </nav>
        <div class="footer-details">
          <strong>{{ company.englishName }}</strong>
          <dl class="footer-contact-list">
            <div class="footer-phone-row">
              <dt>
                <Phone :size="16" :stroke-width="1.6" aria-hidden="true" />전화
              </dt>
              <dd class="footer-phone-numbers">
                <template
                  v-for="(phone, index) in company.contacts.phones"
                  :key="phone.href"
                >
                  <span v-if="index > 0" aria-hidden="true">/</span>
                  <a :href="phone.href">{{ phone.label }}</a>
                </template>
              </dd>
            </div>
            <div>
              <dt>
                <Printer
                  :size="16"
                  :stroke-width="1.6"
                  aria-hidden="true"
                />팩스
              </dt>
              <dd>{{ company.contacts.fax }}</dd>
            </div>
            <div>
              <dt>
                <Smartphone
                  :size="16"
                  :stroke-width="1.6"
                  aria-hidden="true"
                />모바일
              </dt>
              <dd>
                <a :href="company.contacts.mobile.href">{{
                  company.contacts.mobile.label
                }}</a>
              </dd>
            </div>
            <div>
              <dt>
                <Mail :size="16" :stroke-width="1.6" aria-hidden="true" />이메일
              </dt>
              <dd>
                <a :href="`mailto:${company.contacts.email}`">{{
                  company.contacts.email
                }}</a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
      <div class="public-footer-bottom">
        <span
          >© {{ new Date().getFullYear() }} SOLEX. All rights reserved.</span
        >
        <a href="#main">맨 위로 <ArrowUp :size="15" /></a>
      </div>
    </div>
  </footer>
</template>
