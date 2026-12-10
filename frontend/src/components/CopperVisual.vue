<template>
  <svg
    class="copper-visual"
    viewBox="0 0 740 600"
    role="img"
    aria-labelledby="copper-title"
  >
    <title id="copper-title">
      전해동박을 상징하는 구리 포일 롤 일러스트레이션
    </title>
    <defs>
      <linearGradient id="foil" x1="0" y1="0" x2="0.8" y2="1">
        <stop stop-color="#723922" />
        <stop offset=".22" stop-color="#d28c5f" />
        <stop offset=".42" stop-color="#f0c296" />
        <stop offset=".56" stop-color="#ac5b35" />
        <stop offset=".78" stop-color="#693b2d" />
        <stop offset="1" stop-color="#d69a76" />
      </linearGradient>
      <linearGradient id="roll" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#44231c" />
        <stop offset=".15" stop-color="#a55f3d" />
        <stop offset=".4" stop-color="#e8b28a" />
        <stop offset=".5" stop-color="#f9d6b5" />
        <stop offset=".7" stop-color="#a65d3c" />
        <stop offset="1" stop-color="#5d3023" />
      </linearGradient>
      <radialGradient id="end">
        <stop stop-color="#c78962" />
        <stop offset=".6" stop-color="#c38964" />
        <stop offset=".8" stop-color="#e7b897" />
        <stop offset="1" stop-color="#8a513b" />
      </radialGradient>
      <radialGradient id="shadow">
        <stop stop-color="#57331f" stop-opacity=".3" />
        <stop offset="1" stop-color="#57331f" stop-opacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="394" cy="505" rx="300" ry="62" fill="url(#shadow)" />
    <g transform="translate(40 2) rotate(-16 350 300)">
      <path
        d="M170 284 L470 284 C440 423 475 457 644 470 L387 553 C189 479 167 406 170 284Z"
        fill="url(#foil)"
      />
      <path
        d="M180 288 L480 288 C481 148 411 98 347 137 L112 252Z"
        fill="url(#roll)"
      />
      <path
        d="M180 169 L454 115 C522 103 554 191 538 257 C524 316 487 350 446 354 L172 410Z"
        fill="url(#roll)"
      />
      <ellipse cx="177" cy="289" rx="81" ry="122" fill="url(#end)" />
      <g fill="none" stroke="#945534" stroke-width="1" opacity=".7">
        <ellipse cx="177" cy="289" rx="74" ry="114" />
        <ellipse cx="177" cy="289" rx="68" ry="106" />
        <ellipse cx="177" cy="289" rx="61" ry="98" />
        <ellipse cx="177" cy="289" rx="54" ry="90" />
        <ellipse cx="177" cy="289" rx="47" ry="82" />
        <ellipse cx="177" cy="289" rx="40" ry="74" />
      </g>
      <ellipse cx="177" cy="289" rx="32" ry="62" fill="#6b4735" />
      <ellipse cx="185" cy="288" rx="22" ry="52" fill="#322720" />
      <path
        d="M203 171 L451 121"
        stroke="#f5ccb0"
        stroke-width="2"
        opacity=".7"
      />
      <path d="M402 546 L642 470" stroke="#edbd9b" stroke-width="2" />
    </g>
    <g fill="none" stroke="#ad7758" stroke-width=".8" opacity=".45">
      <path d="M38 101H202M38 93v16M202 93v16" />
      <circle cx="632" cy="390" r="34" />
      <path d="M598 390h68M632 356v68" />
    </g>
    <text x="38" y="78" fill="#8a5c45" font-size="10" letter-spacing="2">
      MATERIAL / Cu
    </text>
    <text x="550" y="560" fill="#8a5c45" font-size="10" letter-spacing="2">
      PRECISION IN EVERY LAYER
    </text>
  </svg>
</template>
