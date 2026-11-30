// Destination catalog and facility concepts. Planned destinations have no detail page yet.
export const categories = [
  "stay",
  "move",
  "live",
  "heal",
  "learn",
  "beyond"
];

export const destinations = [
  {
    "id": "abyss",
    "name": "THE ABYSS",
    "category": "stay",
    "status": "preview",
    "art": "abyss",
    "summary": {
      "en": "300 m beneath the waves",
      "ko": "수심 300m의 심해 호텔"
    },
    "hero": "assets/abyss-hero.webp",
    "imageWidth": 1672,
    "imageHeight": 941,
    "imageAlt": {
      "en": "AI-assisted concept artwork of THE ABYSS, a ring-shaped underwater hotel.",
      "ko": "고리 형태의 심해 호텔 THE ABYSS를 표현한 AI 활용 콘셉트 아트."
    }
  },
  {
    "id": "aeris",
    "name": "AERIS",
    "category": "stay",
    "status": "planned",
    "art": "cloud",
    "summary": {
      "en": "A retreat above the clouds",
      "ko": "구름 위의 리조트"
    }
  },
  {
    "id": "orbit",
    "name": "ORBIT",
    "category": "beyond",
    "status": "planned",
    "art": "orbit",
    "summary": {
      "en": "A sanctuary beyond Earth",
      "ko": "지구 너머의 우주 호텔"
    }
  },
  {
    "id": "eden-city",
    "name": "EDEN CITY",
    "category": "live",
    "status": "planned",
    "art": "city",
    "summary": {
      "en": "A city that grows with nature",
      "ko": "자연과 함께 자라는 도시"
    }
  },
  {
    "id": "vitalis",
    "name": "VITALIS",
    "category": "heal",
    "status": "planned",
    "art": "heal",
    "summary": {
      "en": "A new architecture of care",
      "ko": "미래의 치유센터"
    }
  },
  {
    "id": "nova-library",
    "name": "NOVA LIBRARY",
    "category": "learn",
    "status": "planned",
    "art": "learn",
    "summary": {
      "en": "Knowledge without walls",
      "ko": "경계 없는 미래 도서관"
    }
  },
  {
    "id": "horizon",
    "name": "HORIZON",
    "category": "move",
    "status": "planned",
    "art": "move",
    "summary": {
      "en": "A journey across continents",
      "ko": "대륙을 잇는 미래 열차"
    }
  }
];

// Diagram zones: 0 arrival hub; 1 accommodation; 2 dining; 3 wellness / observation.
export const facilities = {
  "abyss": {
    "id": "abyss",
    "diagram": "abyss-ring",
    "presentation": {
      "editionKey": "edition",
      "heroTagKey": "abyssTag",
      "heroTitleKey": "abyssTitle",
      "heroTextKey": "abyssText",
      "designTagKey": "design",
      "designTitleKey": "designTitle",
      "designTextKey": "designText",
      "stats": [
        {"value": "300m", "labelKey": "depth"},
        {"value": "2126", "labelKey": "year"},
        {"value": "03", "labelKey": "wings"}
      ]
    },
    "spaces": [
      {
        "id": "arrival",
        "name": {
          "en": "Arrival Atrium",
          "ko": "도착 아트리움"
        },
        "description": {
          "en": "An enclosed docking hub opens into a curved, warm-lit atrium with framed ocean views. Step-free circulation connects the three wings.",
          "ko": "밀폐형 도킹 허브에서 따뜻한 곡선형 로비로 이어집니다. 무단차 이동 동선이 세 구역을 연결합니다."
        },
        "zone": 0
      },
      {
        "id": "suite",
        "name": {
          "en": "The Abyss Suite",
          "ko": "어비스 스위트"
        },
        "description": {
          "en": "A quiet, human-scale suite with recessed oval observation windows, pale textiles and a view of the dark ocean.",
          "ko": "타원형 전망창, 밝은 패브릭과 깊은 바다 전망을 갖춘 인간적인 규모의 객실입니다."
        },
        "zone": 1
      },
      {
        "id": "restaurant",
        "name": {
          "en": "Pelagic Restaurant",
          "ko": "펠라직 레스토랑"
        },
        "description": {
          "en": "A curved dining room with intimate lighting, a low ceiling and repeating framed ocean windows.",
          "ko": "낮은 곡선 천장과 은은한 조명, 반복되는 해양 전망창을 갖춘 레스토랑입니다."
        },
        "zone": 2
      },
      {
        "id": "sanctuary",
        "name": {
          "en": "The Blue Sanctuary",
          "ko": "블루 생추어리"
        },
        "description": {
          "en": "A serene indoor pool, physically separated from the ocean in the imagined design, with accessible relaxation areas.",
          "ko": "가상 설계에서 바다와 분리된 실내 수영장과 접근성 높은 휴식 공간입니다."
        },
        "zone": 3
      },
      {
        "id": "gallery",
        "name": {
          "en": "Ocean Gallery",
          "ko": "오션 갤러리"
        },
        "description": {
          "en": "An enclosed observation corridor where visitors contemplate marine life in its natural environment.",
          "ko": "해양 생물을 자연 상태로 바라보는 밀폐형 전망 통로입니다."
        },
        "zone": 3
      }
    ],
    "technologies": [
      {
        "id": "pressure",
        "name": {
          "en": "Pressure & materials",
          "ko": "수압과 소재"
        },
        "current": {
          "en": "Submersibles use pressure-resistant hulls and engineered viewports.",
          "ko": "잠수정은 내압 선체와 공학적으로 설계된 관측창을 사용합니다."
        },
        "speculative": {
          "en": "Large, modular transparent composite pressure windows. This is a fictional engineering concept.",
          "ko": "대형 모듈식 투명 복합소재 압력창. 검증되지 않은 가상 공학 개념입니다."
        }
      },
      {
        "id": "life-support",
        "name": {
          "en": "Life support",
          "ko": "생명 유지"
        },
        "current": {
          "en": "Underwater habitats require controlled breathing gas, air quality and emergency systems.",
          "ko": "수중 거주 시설에는 호흡 기체, 공기질 관리와 비상 시스템이 필요합니다."
        },
        "speculative": {
          "en": "A self-monitoring closed-loop support system with independent compartments. Feasibility unknown.",
          "ko": "독립 구획을 갖춘 자가 감시 폐쇄 순환 시스템. 실현 가능성은 미검증입니다."
        }
      },
      {
        "id": "ocean-coexistence",
        "name": {
          "en": "Ocean coexistence",
          "ko": "해양 공존"
        },
        "current": {
          "en": "Light, sound and physical disturbance can affect marine ecosystems.",
          "ko": "빛과 소음, 물리적 교란은 해양 생태계에 영향을 줄 수 있습니다."
        },
        "speculative": {
          "en": "Low-disturbance lighting and isolated foundations intended to reduce impact; ecological outcomes unverified.",
          "ko": "영향 최소화를 목표로 한 저교란 조명과 독립 기초. 생태적 결과는 검증되지 않았습니다."
        }
      }
    ]
  }
};
