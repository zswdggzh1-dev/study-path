/* Generated from data/catalog.json. */
globalThis.CatalogData = {
  "schemaVersion": 2,
  "version": "3.0.0",
  "checkedAt": "2026-11-16",
  "programs": [
    {
      "degree": "master",
      "mode": "full-time",
      "verification": "reviewed",
      "checkedAt": "2026-11-13",
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "id": "bath-cs-2027",
      "institution": "University of Bath",
      "name": "Computer Science MSc",
      "country": "uk",
      "city": "Bath",
      "directions": [
        "computer-science",
        "software-engineering"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 30900,
        "currency": "GBP",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/28",
        "source": "bath-fees"
      },
      "deadlines": [
        {
          "date": "2027-07-31",
          "label": {
            "zh-CN": "海外申请截止；可能提前招满",
            "en": "Overseas deadline; may close early"
          },
          "source": "bath"
        }
      ],
      "requirements": {
        "degree": "bachelor",
        "grade": {
          "kind": "china-range",
          "minimum": 62,
          "upper": 67,
          "source": "bath"
        },
        "subject": {
          "kind": "any",
          "note": {
            "zh-CN": "允许跨专业；计算机本科如课程重叠过多需另行确认。",
            "en": "Conversion route; prior computing overlap requires individual review."
          },
          "source": "bath"
        },
        "courses": [
          {
            "id": "quantitative",
            "required": true,
            "source": "bath"
          }
        ],
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 6,
              "reading": 6,
              "writing": 6,
              "speaking": 6
            }
          ],
          "source": "bath"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "summary": {
        "zh-CN": "跨专业计算机路线，需要证明代数、微积分等定量能力。",
        "en": "A conversion route requiring evidence of quantitative preparation."
      },
      "curriculum": {
        "zh-CN": "涵盖编程、算法、软件开发与人工智能。",
        "en": "Study areas include programming, algorithms, software development and AI."
      },
      "notes": {
        "zh-CN": "中国四年制本科成绩要求因院校为62%–67%；区间内需确认所属门槛。语言成绩有效期及豁免另核。",
        "en": "Chinese four-year degree thresholds vary by institution (62–67%). Confirm the applicable threshold, test validity and exemptions."
      },
      "sources": [
        {
          "id": "bath",
          "url": "https://www.bath.ac.uk/courses/postgraduate-2027/taught-postgraduate-courses/msc-computer-science/",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "degree",
            "grade",
            "subject",
            "courses",
            "ielts",
            "deadlines",
            "curriculum"
          ],
          "checkedAt": "2026-11-13",
          "access": "readable-official-page",
          "language": "en",
          "directHttpStatus": 200
        },
        {
          "id": "bath-fees",
          "url": "https://www.bath.ac.uk/corporate-information/faculty-of-science-taught-postgraduate-tuition-fees-2027-28/",
          "fields": [
            "tuition"
          ],
          "checkedAt": "2026-11-13",
          "access": "readable-official-page",
          "language": "en",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "degree": "master",
      "mode": "full-time",
      "verification": "reviewed",
      "checkedAt": "2026-11-13",
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "id": "glasgow-sd-2027",
      "institution": "University of Glasgow",
      "name": "Software Development (Conversion) MSc",
      "country": "uk",
      "city": "Glasgow",
      "directions": [
        "software-engineering",
        "computer-science"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 34815,
        "currency": "GBP",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/28",
        "source": "glasgow"
      },
      "deadlines": [
        {
          "date": "2026-12-17",
          "label": {
            "zh-CN": "国际生第2轮；不是最终截止",
            "en": "International round 2; not final deadline"
          },
          "source": "glasgow"
        },
        {
          "date": "2027-07-08",
          "label": {
            "zh-CN": "国际生第6轮结束",
            "en": "End of international round 6"
          },
          "source": "glasgow"
        }
      ],
      "requirements": {
        "degree": "bachelor",
        "grade": {
          "kind": "uk-class",
          "minimum": "2:1",
          "source": "glasgow"
        },
        "subject": {
          "kind": "computing-share-below",
          "maxExclusive": 50,
          "source": "glasgow"
        },
        "courses": [],
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "writing": 6.5,
              "listening": 6,
              "reading": 6,
              "speaking": 6
            },
            {
              "writing": 6,
              "listening": 6.5,
              "reading": 6.5,
              "speaking": 6.5
            }
          ],
          "source": "glasgow"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "summary": {
        "zh-CN": "面向计算机学分占比较低的申请者；计算机学分须少于50%。",
        "en": "Conversion study for applicants whose computing credits account for less than half of their degree."
      },
      "curriculum": {
        "zh-CN": "涵盖编程、数据库、软件工程与独立项目。",
        "en": "Study areas include programming, databases, software engineering and an independent project."
      },
      "notes": {
        "zh-CN": "常规要求英国2:1或同等学历；2:2加八年以上经验可个案考虑，不自动拒绝该例外。",
        "en": "The standard route uses a UK 2:1 or equivalent. A 2:2 with over eight years of experience may be considered individually."
      },
      "sources": [
        {
          "id": "glasgow",
          "url": "https://www.gla.ac.uk/postgraduate/taught/softwaredevelopmentconversion/",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "tuition",
            "degree",
            "grade",
            "subject",
            "ielts",
            "deadlines",
            "curriculum"
          ],
          "checkedAt": "2026-11-13",
          "access": "readable-official-page",
          "language": "en",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "degree": "master",
      "mode": "full-time",
      "verification": "reviewed",
      "checkedAt": "2026-11-13",
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "id": "southampton-ds-2027",
      "institution": "University of Southampton",
      "name": "Data Science (MSc)",
      "country": "uk",
      "city": "Southampton",
      "directions": [
        "data-science"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": null,
      "deadlines": [],
      "requirements": {
        "degree": "bachelor",
        "grade": {
          "kind": "uk-class",
          "minimum": "2:1",
          "source": "soton"
        },
        "subject": {
          "kind": "related",
          "accepted": [
            "computer-science",
            "computer-engineering",
            "software-engineering",
            "mathematics",
            "physics"
          ],
          "source": "soton"
        },
        "courses": [
          {
            "id": "programming",
            "required": true,
            "source": "soton"
          },
          {
            "id": "advanced-math",
            "required": true,
            "source": "soton"
          }
        ],
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 6,
              "reading": 6,
              "writing": 6,
              "speaking": 6
            }
          ],
          "source": "soton"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "summary": {
        "zh-CN": "计算机或相关学科路线，需编程及高等数学课程背景。",
        "en": "A computing-related route requiring programming and advanced mathematics coursework."
      },
      "curriculum": {
        "zh-CN": "方向包括数据可视化、机器学习及研究项目。",
        "en": "Study areas include visualization, machine learning and a research project."
      },
      "notes": {
        "zh-CN": "中国院校需属于校方A/B/C档；具体院校与成绩换算未录入。课程成绩也需达到校方2:1等值要求。学费及截止未核实。",
        "en": "Chinese institutions must meet the university’s A/B/C tier policy. Institution mapping and grade equivalence remain unrecorded. Required module grades need review; tuition and deadlines are unverified."
      },
      "sources": [
        {
          "id": "soton",
          "url": "https://www.southampton.ac.uk/courses/data-science-masters-msc",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "degree",
            "grade",
            "subject",
            "courses",
            "ielts",
            "curriculum"
          ],
          "checkedAt": "2026-11-13",
          "access": "readable-official-page",
          "language": "en",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "degree": "master",
      "mode": "full-time",
      "verification": "reviewed",
      "checkedAt": "2026-11-13",
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "id": "hku-cs-2027",
      "institution": "The University of Hong Kong",
      "name": "Master of Science in Computer Science",
      "country": "hk",
      "city": "Hong Kong",
      "directions": [
        "computer-science"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 375000,
        "currency": "HKD",
        "scope": "full-program",
        "feeStatus": "non-local",
        "year": "2027/28",
        "provisional": true,
        "source": "hku"
      },
      "deadlines": [
        {
          "date": "2026-12-01T12:00:00+08:00",
          "label": {
            "zh-CN": "主轮，香港时间中午12点",
            "en": "Main round, noon Hong Kong time"
          },
          "source": "hku"
        },
        {
          "date": "2027-04-30T12:00:00+08:00",
          "label": {
            "zh-CN": "补录轮，香港时间中午12点",
            "en": "Clearing round, noon Hong Kong time"
          },
          "source": "hku"
        }
      ],
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "summary": {
        "zh-CN": "涵盖多个计算机方向；申请路径及奖学金安排需分别核对。",
        "en": "Multiple computing streams, with separate application pathways and fellowship arrangements."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实2027/28申请安排、期限和非本地学费；学费尚待大学批准。当前页将入学及语言条件链接至另一页面，具体门槛保留待确认。",
        "en": "2027/28 application arrangements, dates and non-local tuition were checked. Fees remain subject to approval. Detailed admission and language thresholds are linked elsewhere and remain unverified here."
      },
      "sources": [
        {
          "id": "hku",
          "url": "https://master.cds.hku.hk/msccs/about/msc-in-computer-science-application-procedure-2027-28/",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "tuition",
            "deadlines"
          ],
          "checkedAt": "2026-11-13",
          "access": "readable-official-page",
          "language": "en",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "degree": "master",
      "mode": "full-time",
      "verification": "reviewed",
      "checkedAt": "2026-11-13",
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "id": "hkust-it-2027",
      "institution": "The Hong Kong University of Science and Technology",
      "name": "Master of Science in Information Technology",
      "country": "hk",
      "city": "Hong Kong",
      "directions": [
        "information-systems",
        "computer-science"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 320000,
        "currency": "HKD",
        "scope": "full-program",
        "feeStatus": "non-local",
        "year": "2027/28",
        "source": "ust"
      },
      "deadlines": [
        {
          "date": "2026-12-01",
          "label": {
            "zh-CN": "非本地第1轮；滚动录取",
            "en": "Non-local round 1; rolling admissions"
          },
          "source": "ust"
        },
        {
          "date": "2027-03-01",
          "label": {
            "zh-CN": "非本地第2轮",
            "en": "Non-local round 2"
          },
          "source": "ust"
        }
      ],
      "requirements": {
        "degree": "bachelor",
        "grade": null,
        "subject": {
          "kind": "related",
          "accepted": [
            "computer-science",
            "computer-engineering"
          ],
          "source": "ust"
        },
        "courses": [],
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 5.5,
              "reading": 5.5,
              "writing": 5.5,
              "speaking": 5.5
            }
          ],
          "source": "ust"
        },
        "toeflNew": {
          "overall": 4.5,
          "source": "ust"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "summary": {
        "zh-CN": "计算机工程、计算机科学或相关专业；可探索网络安全方向。",
        "en": "For computing-related graduates, with an optional cybersecurity concentration."
      },
      "curriculum": {
        "zh-CN": "至少30学分，提供网络安全方向。",
        "en": "At least 30 credits, with a cybersecurity concentration available."
      },
      "notes": {
        "zh-CN": "需同一次考试成绩，不接受居家考试；英语教学背景可申请豁免，须人工核验。新版托福要求适用于2026年1月21日起的考试。",
        "en": "A single test attempt is required; home tests are not accepted. English-medium exemptions require review. The new TOEFL threshold applies from 21 January 2026."
      },
      "sources": [
        {
          "id": "ust",
          "url": "https://prog-crs.hkust.edu.hk/pgprog/2027-28/msc-it",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "tuition",
            "degree",
            "subject",
            "ielts",
            "toeflNew",
            "deadlines",
            "curriculum"
          ],
          "checkedAt": "2026-11-13",
          "access": "readable-official-page",
          "language": "en",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "degree": "master",
      "mode": "full-time",
      "verification": "reviewed",
      "checkedAt": "2026-11-13",
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "id": "melbourne-it-current",
      "institution": "The University of Melbourne",
      "name": "Master of Information Technology",
      "country": "au",
      "city": "Melbourne",
      "directions": [
        "information-systems",
        "computer-science"
      ],
      "entryYear": null,
      "duration": {
        "min": 1,
        "max": 2,
        "requiresAssessment": true
      },
      "tuition": null,
      "deadlines": [],
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 6,
              "reading": 6,
              "writing": 6,
              "speaking": 6
            }
          ],
          "source": "melbourne"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "summary": {
        "zh-CN": "官网列有1、1.5及2年入口；实际入口取决于既往学习及经验评估。",
        "en": "The official page lists 1, 1.5 and 2-year entry points, subject to prior-study and experience assessment."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "官网当前页可读，但具体招生年份及国际生入口条件未完整展开；学费、学术门槛和可获学分减免均待确认。不能默认获得一年制入口。",
        "en": "The current page is readable, but intake-year and international entry-point details are incomplete. Tuition, academic thresholds and advanced standing remain unverified. Do not assume eligibility for the one-year route."
      },
      "sources": [
        {
          "id": "melbourne",
          "url": "https://study.unimelb.edu.au/find/courses/graduate/master-of-information-technology/entry-requirements",
          "fields": [
            "name",
            "duration",
            "ielts"
          ],
          "checkedAt": "2026-11-13",
          "access": "readable-via-web;direct-http-403",
          "language": "en",
          "directHttpStatus": 403
        }
      ]
    },
    {
      "id": "gla-creative-sound-design-audiovisual-media",
      "institution": "University of Glasgow",
      "name": "Creative Sound Design & Audiovisual Media MSc",
      "country": "uk",
      "city": "Glasgow",
      "degree": "master",
      "directions": [
        "design"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 27390,
        "currency": "GBP",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/2028",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": {
          "kind": "uk-class",
          "minimum": "2:1",
          "source": "program",
          "exceptionsPossible": true
        },
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 6,
              "reading": 6,
              "writing": 6,
              "speaking": 6
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-11-05",
          "label": {
            "zh-CN": "国际申请第1轮结束；可能提前招满",
            "en": "End of international round 1; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2026-12-17",
          "label": {
            "zh-CN": "国际申请第2轮结束；可能提前招满",
            "en": "End of international round 2; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-02-04",
          "label": {
            "zh-CN": "国际申请第3轮结束；可能提前招满",
            "en": "End of international round 3; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-03-25",
          "label": {
            "zh-CN": "国际申请第4轮结束；可能提前招满",
            "en": "End of international round 4; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-05-13",
          "label": {
            "zh-CN": "国际申请第5轮结束；可能提前招满",
            "en": "End of international round 5; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-07-08",
          "label": {
            "zh-CN": "国际申请第6轮结束；可能提前招满",
            "en": "End of international round 6; may fill early"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.gla.ac.uk/postgraduate/taught/creative-sound-design-audiovisual-media/",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "degree",
            "grade",
            "subject",
            "ielts",
            "tuition",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "gla-cybersecurity",
      "institution": "University of Glasgow",
      "name": "Cybersecurity MSc",
      "country": "uk",
      "city": "Glasgow",
      "degree": "master",
      "directions": [
        "cybersecurity"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 34815,
        "currency": "GBP",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/2028",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": {
          "kind": "uk-class",
          "minimum": "2:1",
          "source": "program",
          "exceptionsPossible": false
        },
        "subject": {
          "kind": "computing-share-at-least",
          "minimum": 50,
          "source": "program"
        },
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-11-05",
          "label": {
            "zh-CN": "国际申请第1轮结束；可能提前招满",
            "en": "End of international round 1; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2026-12-17",
          "label": {
            "zh-CN": "国际申请第2轮结束；可能提前招满",
            "en": "End of international round 2; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-02-04",
          "label": {
            "zh-CN": "国际申请第3轮结束；可能提前招满",
            "en": "End of international round 3; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-03-25",
          "label": {
            "zh-CN": "国际申请第4轮结束；可能提前招满",
            "en": "End of international round 4; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-05-13",
          "label": {
            "zh-CN": "国际申请第5轮结束；可能提前招满",
            "en": "End of international round 5; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-07-08",
          "label": {
            "zh-CN": "国际申请第6轮结束；可能提前招满",
            "en": "End of international round 6; may fill early"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "需计算机主修及至少50%计算机或高级编程学分；具体课程须核实。",
        "en": "Requires a computing major and at least 50% computing or advanced-programming credits; verify modules."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.gla.ac.uk/postgraduate/taught/cybersecurity/",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "degree",
            "grade",
            "ielts",
            "tuition",
            "deadlines",
            "subject"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "gla-public-policy",
      "institution": "University of Glasgow",
      "name": "Public Policy MSc",
      "country": "uk",
      "city": "Glasgow",
      "degree": "master",
      "directions": [
        "public-policy"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 30390,
        "currency": "GBP",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/2028",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": {
          "kind": "uk-class",
          "minimum": "2:1",
          "source": "program",
          "exceptionsPossible": true
        },
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 6,
              "reading": 6,
              "writing": 6,
              "speaking": 6
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-11-05",
          "label": {
            "zh-CN": "国际申请第1轮结束；可能提前招满",
            "en": "End of international round 1; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2026-12-17",
          "label": {
            "zh-CN": "国际申请第2轮结束；可能提前招满",
            "en": "End of international round 2; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-02-04",
          "label": {
            "zh-CN": "国际申请第3轮结束；可能提前招满",
            "en": "End of international round 3; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-03-25",
          "label": {
            "zh-CN": "国际申请第4轮结束；可能提前招满",
            "en": "End of international round 4; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-05-13",
          "label": {
            "zh-CN": "国际申请第5轮结束；可能提前招满",
            "en": "End of international round 5; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-07-08",
          "label": {
            "zh-CN": "国际申请第6轮结束；可能提前招满",
            "en": "End of international round 6; may fill early"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.gla.ac.uk/postgraduate/taught/public-policy/",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "degree",
            "grade",
            "ielts",
            "tuition",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "gla-corporate-finance-banking",
      "institution": "University of Glasgow",
      "name": "Corporate Finance & Banking MSc",
      "country": "uk",
      "city": "Glasgow",
      "degree": "master",
      "directions": [
        "finance"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 37089,
        "currency": "GBP",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/2028",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": {
          "kind": "uk-class",
          "minimum": "2:1",
          "source": "program",
          "exceptionsPossible": false
        },
        "subject": {
          "kind": "any",
          "source": "program"
        },
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 6,
              "reading": 6,
              "writing": 6,
              "speaking": 6
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-11-05",
          "label": {
            "zh-CN": "国际申请第1轮结束；可能提前招满",
            "en": "End of international round 1; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2026-12-17",
          "label": {
            "zh-CN": "国际申请第2轮结束；可能提前招满",
            "en": "End of international round 2; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-02-04",
          "label": {
            "zh-CN": "国际申请第3轮结束；可能提前招满",
            "en": "End of international round 3; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-03-25",
          "label": {
            "zh-CN": "国际申请第4轮结束；可能提前招满",
            "en": "End of international round 4; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-05-13",
          "label": {
            "zh-CN": "国际申请第5轮结束；可能提前招满",
            "en": "End of international round 5; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-07-08",
          "label": {
            "zh-CN": "国际申请第6轮结束；可能提前招满",
            "en": "End of international round 6; may fill early"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.gla.ac.uk/postgraduate/taught/corporate-finance-banking/",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "degree",
            "grade",
            "subject",
            "ielts",
            "tuition",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "gla-creative-industries-cultural-policy",
      "institution": "University of Glasgow",
      "name": "Creative Industries & Cultural Policy MSc",
      "country": "uk",
      "city": "Glasgow",
      "degree": "master",
      "directions": [
        "media-communication"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 28275,
        "currency": "GBP",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/2028",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": {
          "kind": "uk-class",
          "minimum": "2:1",
          "source": "program",
          "exceptionsPossible": true
        },
        "subject": {
          "kind": "any",
          "source": "program"
        },
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 6,
              "reading": 6,
              "writing": 6,
              "speaking": 6
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-11-05",
          "label": {
            "zh-CN": "国际申请第1轮结束；可能提前招满",
            "en": "End of international round 1; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2026-12-17",
          "label": {
            "zh-CN": "国际申请第2轮结束；可能提前招满",
            "en": "End of international round 2; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-02-04",
          "label": {
            "zh-CN": "国际申请第3轮结束；可能提前招满",
            "en": "End of international round 3; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-03-25",
          "label": {
            "zh-CN": "国际申请第4轮结束；可能提前招满",
            "en": "End of international round 4; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-05-13",
          "label": {
            "zh-CN": "国际申请第5轮结束；可能提前招满",
            "en": "End of international round 5; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-07-08",
          "label": {
            "zh-CN": "国际申请第6轮结束；可能提前招满",
            "en": "End of international round 6; may fill early"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.gla.ac.uk/postgraduate/taught/creative-industries-cultural-policy/",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "degree",
            "grade",
            "subject",
            "ielts",
            "tuition",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "gla-computingscience",
      "institution": "University of Glasgow",
      "name": "Computing Science MSc/PgDip/PgCert",
      "country": "uk",
      "city": "Glasgow",
      "degree": "master",
      "directions": [
        "computer-science"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 34815,
        "currency": "GBP",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/2028",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": {
          "kind": "uk-class",
          "minimum": "2:1",
          "source": "program",
          "exceptionsPossible": false
        },
        "subject": {
          "kind": "computing-share-at-least",
          "minimum": 50,
          "source": "program"
        },
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-11-05",
          "label": {
            "zh-CN": "国际申请第1轮结束；可能提前招满",
            "en": "End of international round 1; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2026-12-17",
          "label": {
            "zh-CN": "国际申请第2轮结束；可能提前招满",
            "en": "End of international round 2; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-02-04",
          "label": {
            "zh-CN": "国际申请第3轮结束；可能提前招满",
            "en": "End of international round 3; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-03-25",
          "label": {
            "zh-CN": "国际申请第4轮结束；可能提前招满",
            "en": "End of international round 4; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-05-13",
          "label": {
            "zh-CN": "国际申请第5轮结束；可能提前招满",
            "en": "End of international round 5; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-07-08",
          "label": {
            "zh-CN": "国际申请第6轮结束；可能提前招满",
            "en": "End of international round 6; may fill early"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "需计算机主修及至少50%计算机或高级编程学分；具体课程与成绩须核实。",
        "en": "Requires a computing major and at least 50% computing or advanced-programming credits; transcript review is essential."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.gla.ac.uk/postgraduate/taught/computingscience/",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "degree",
            "grade",
            "ielts",
            "tuition",
            "deadlines",
            "subject"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "gla-aerospace-engineering",
      "institution": "University of Glasgow",
      "name": "Aerospace Engineering MSc",
      "country": "uk",
      "city": "Glasgow",
      "degree": "master",
      "directions": [
        "mechanical-engineering"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 34815,
        "currency": "GBP",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/2028",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": {
          "kind": "uk-class",
          "minimum": "2:1",
          "source": "program",
          "exceptionsPossible": true
        },
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 6,
              "reading": 6,
              "writing": 6,
              "speaking": 6
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-11-05",
          "label": {
            "zh-CN": "国际申请第1轮结束；可能提前招满",
            "en": "End of international round 1; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2026-12-17",
          "label": {
            "zh-CN": "国际申请第2轮结束；可能提前招满",
            "en": "End of international round 2; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-02-04",
          "label": {
            "zh-CN": "国际申请第3轮结束；可能提前招满",
            "en": "End of international round 3; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-03-25",
          "label": {
            "zh-CN": "国际申请第4轮结束；可能提前招满",
            "en": "End of international round 4; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-05-13",
          "label": {
            "zh-CN": "国际申请第5轮结束；可能提前招满",
            "en": "End of international round 5; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-07-08",
          "label": {
            "zh-CN": "国际申请第6轮结束；可能提前招满",
            "en": "End of international round 6; may fill early"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.gla.ac.uk/postgraduate/taught/aerospace-engineering/",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "degree",
            "grade",
            "ielts",
            "tuition",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "gla-sociology",
      "institution": "University of Glasgow",
      "name": "Sociology MSc",
      "country": "uk",
      "city": "Glasgow",
      "degree": "master",
      "directions": [
        "sociology"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 27390,
        "currency": "GBP",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/2028",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": {
          "kind": "uk-class",
          "minimum": "2:1",
          "source": "program",
          "exceptionsPossible": true
        },
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 6,
              "reading": 6,
              "writing": 6,
              "speaking": 6
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-11-05",
          "label": {
            "zh-CN": "国际申请第1轮结束；可能提前招满",
            "en": "End of international round 1; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2026-12-17",
          "label": {
            "zh-CN": "国际申请第2轮结束；可能提前招满",
            "en": "End of international round 2; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-02-04",
          "label": {
            "zh-CN": "国际申请第3轮结束；可能提前招满",
            "en": "End of international round 3; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-03-25",
          "label": {
            "zh-CN": "国际申请第4轮结束；可能提前招满",
            "en": "End of international round 4; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-05-13",
          "label": {
            "zh-CN": "国际申请第5轮结束；可能提前招满",
            "en": "End of international round 5; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-07-08",
          "label": {
            "zh-CN": "国际申请第6轮结束；可能提前招满",
            "en": "End of international round 6; may fill early"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.gla.ac.uk/postgraduate/taught/sociology/",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "degree",
            "grade",
            "ielts",
            "tuition",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "gla-business-analytics",
      "institution": "University of Glasgow",
      "name": "Business Analytics MSc",
      "country": "uk",
      "city": "Glasgow",
      "degree": "master",
      "directions": [
        "business-analytics"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 37089,
        "currency": "GBP",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/2028",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": {
          "kind": "uk-class",
          "minimum": "2:1",
          "source": "program",
          "exceptionsPossible": false
        },
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 6,
              "reading": 6,
              "writing": 6,
              "speaking": 6
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-11-05",
          "label": {
            "zh-CN": "国际申请第1轮结束；可能提前招满",
            "en": "End of international round 1; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2026-12-17",
          "label": {
            "zh-CN": "国际申请第2轮结束；可能提前招满",
            "en": "End of international round 2; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-02-04",
          "label": {
            "zh-CN": "国际申请第3轮结束；可能提前招满",
            "en": "End of international round 3; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-03-25",
          "label": {
            "zh-CN": "国际申请第4轮结束；可能提前招满",
            "en": "End of international round 4; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-05-13",
          "label": {
            "zh-CN": "国际申请第5轮结束；可能提前招满",
            "en": "End of international round 5; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-07-08",
          "label": {
            "zh-CN": "国际申请第6轮结束；可能提前招满",
            "en": "End of international round 6; may fill early"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "转专业项目；已有商业分析或较强定量背景须核对适配，不是仅满足2:1即可。",
        "en": "A conversion program: prior business analytics or quantitative study needs a suitability review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.gla.ac.uk/postgraduate/taught/business-analytics/",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "degree",
            "grade",
            "subject",
            "ielts",
            "tuition",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "gla-civil-engineering",
      "institution": "University of Glasgow",
      "name": "Civil Engineering MSc",
      "country": "uk",
      "city": "Glasgow",
      "degree": "master",
      "directions": [
        "civil-engineering"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 34815,
        "currency": "GBP",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/2028",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": {
          "kind": "uk-class",
          "minimum": "2:1",
          "source": "program",
          "exceptionsPossible": true
        },
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 6,
              "reading": 6,
              "writing": 6,
              "speaking": 6
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-11-05",
          "label": {
            "zh-CN": "国际申请第1轮结束；可能提前招满",
            "en": "End of international round 1; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2026-12-17",
          "label": {
            "zh-CN": "国际申请第2轮结束；可能提前招满",
            "en": "End of international round 2; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-02-04",
          "label": {
            "zh-CN": "国际申请第3轮结束；可能提前招满",
            "en": "End of international round 3; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-03-25",
          "label": {
            "zh-CN": "国际申请第4轮结束；可能提前招满",
            "en": "End of international round 4; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-05-13",
          "label": {
            "zh-CN": "国际申请第5轮结束；可能提前招满",
            "en": "End of international round 5; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-07-08",
          "label": {
            "zh-CN": "国际申请第6轮结束；可能提前招满",
            "en": "End of international round 6; may fill early"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.gla.ac.uk/postgraduate/taught/civil-engineering/",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "degree",
            "grade",
            "ielts",
            "tuition",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "gla-curatorialpractice",
      "institution": "University of Glasgow",
      "name": "Curatorial Practice (Contemporary Art) (in conjunction with The Glasgow School of Art) MLitt",
      "country": "uk",
      "city": "Glasgow",
      "degree": "master",
      "directions": [
        "fine-art"
      ],
      "entryYear": null,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.gla.ac.uk/postgraduate/taught/curatorialpractice/",
          "fields": [
            "name",
            "duration",
            "entryYear"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "gla-art-history",
      "institution": "University of Glasgow",
      "name": "Art History MLitt",
      "country": "uk",
      "city": "Glasgow",
      "degree": "master",
      "directions": [
        "fine-art"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 27390,
        "currency": "GBP",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/2028",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": {
          "kind": "uk-class",
          "minimum": "2:1",
          "source": "program",
          "exceptionsPossible": true
        },
        "subject": {
          "kind": "any",
          "source": "program"
        },
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 6,
              "reading": 6,
              "writing": 6,
              "speaking": 6
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-11-05",
          "label": {
            "zh-CN": "国际申请第1轮结束；可能提前招满",
            "en": "End of international round 1; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2026-12-17",
          "label": {
            "zh-CN": "国际申请第2轮结束；可能提前招满",
            "en": "End of international round 2; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-02-04",
          "label": {
            "zh-CN": "国际申请第3轮结束；可能提前招满",
            "en": "End of international round 3; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-03-25",
          "label": {
            "zh-CN": "国际申请第4轮结束；可能提前招满",
            "en": "End of international round 4; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-05-13",
          "label": {
            "zh-CN": "国际申请第5轮结束；可能提前招满",
            "en": "End of international round 5; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-07-08",
          "label": {
            "zh-CN": "国际申请第6轮结束；可能提前招满",
            "en": "End of international round 6; may fill early"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.gla.ac.uk/postgraduate/taught/art-history/",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "degree",
            "grade",
            "subject",
            "ielts",
            "tuition",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "uu-sociology-and-social-research",
      "institution": "Utrecht University",
      "name": "Sociology and Social Research",
      "country": "nl",
      "city": "Utrecht",
      "degree": "master",
      "directions": [
        "sociology"
      ],
      "entryYear": null,
      "duration": {
        "min": 2,
        "max": 2
      },
      "tuition": {
        "amount": 21342,
        "currency": "EUR",
        "scope": "annual",
        "feeStatus": "non-EU/EEA",
        "year": "2026/2027",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": "en",
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.uu.nl/en/masters/sociology-and-social-research",
          "fields": [
            "name",
            "duration",
            "tuition",
            "teachingLanguage"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://www.uu.nl/en/masters/sociology-and-social-research/application-and-admission/degree-from-a-non-dutch-university",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "uu-artificial-intelligence",
      "institution": "Utrecht University",
      "name": "Artificial Intelligence",
      "country": "nl",
      "city": "Utrecht",
      "degree": "master",
      "directions": [
        "ai"
      ],
      "entryYear": null,
      "duration": {
        "min": 2,
        "max": 2
      },
      "tuition": {
        "amount": 25306,
        "currency": "EUR",
        "scope": "annual",
        "feeStatus": "non-EU/EEA",
        "year": "2026/2027",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": "en",
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.uu.nl/en/masters/artificial-intelligence",
          "fields": [
            "name",
            "duration",
            "tuition",
            "teachingLanguage"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://www.uu.nl/en/masters/artificial-intelligence/application-and-admission/degree-from-a-non-dutch-university",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "uu-economic-policy",
      "institution": "Utrecht University",
      "name": "Economic Policy",
      "country": "nl",
      "city": "Utrecht",
      "degree": "master",
      "directions": [
        "economics"
      ],
      "entryYear": null,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 21342,
        "currency": "EUR",
        "scope": "annual",
        "feeStatus": "non-EU/EEA",
        "year": "2026/2027",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": "en",
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.uu.nl/en/masters/economic-policy",
          "fields": [
            "name",
            "duration",
            "tuition",
            "teachingLanguage"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://www.uu.nl/en/masters/economic-policy/application-and-admission/degree-from-a-non-dutch-university",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "uu-new-media-digital-culture",
      "institution": "Utrecht University",
      "name": "New Media & Digital Culture",
      "country": "nl",
      "city": "Utrecht",
      "degree": "master",
      "directions": [
        "media-communication"
      ],
      "entryYear": null,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 21342,
        "currency": "EUR",
        "scope": "annual",
        "feeStatus": "non-EU/EEA",
        "year": "2026/2027",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": "en",
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.uu.nl/en/masters/new-media-digital-culture",
          "fields": [
            "name",
            "duration",
            "tuition",
            "teachingLanguage"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://www.uu.nl/en/masters/new-media-digital-culture/application-and-admission/degree-from-a-non-dutch-university",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "tum-aerospace-master-of-science-msc",
      "institution": "Technical University of Munich",
      "name": "Aerospace",
      "country": "de",
      "city": "Garching",
      "degree": "master",
      "directions": [
        "mechanical-engineering"
      ],
      "entryYear": null,
      "duration": {
        "min": 2,
        "max": 2
      },
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.tum.de/en/studies/degree-programs/detail/aerospace-master-of-science-msc",
          "fields": [
            "name",
            "duration"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "tum-aerospace-engineering-master-of-science-msc",
      "institution": "Technical University of Munich",
      "name": "Aerospace Engineering",
      "country": "de",
      "city": "Singapore",
      "degree": "master",
      "directions": [
        "mechanical-engineering"
      ],
      "entryYear": null,
      "duration": {
        "min": 2,
        "max": 2
      },
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": "en",
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.tum.de/en/studies/degree-programs/detail/aerospace-engineering-master-of-science-msc",
          "fields": [
            "name",
            "duration",
            "teachingLanguage"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "tum-agrifood-economics-policy-and-regulation",
      "institution": "Technical University of Munich",
      "name": "AgriFood Economics, Policy and Regulation",
      "country": "de",
      "city": "Weihenstephan (Freising)",
      "degree": "master",
      "directions": [
        "economics"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": "en",
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.tum.de/en/studies/degree-programs/detail/agrifood-economics-policy-and-regulation",
          "fields": [
            "name",
            "teachingLanguage"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "uu-applied-data-science",
      "institution": "Utrecht University",
      "name": "Applied Data Science",
      "country": "nl",
      "city": "Utrecht",
      "degree": "master",
      "directions": [
        "data-science"
      ],
      "entryYear": null,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 25306,
        "currency": "EUR",
        "scope": "annual",
        "feeStatus": "non-EU/EEA",
        "year": "2026/2027",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": "en",
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.uu.nl/en/masters/applied-data-science",
          "fields": [
            "name",
            "duration",
            "tuition",
            "teachingLanguage"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://www.uu.nl/en/masters/applied-data-science/application-and-admission/degree-from-a-non-dutch-research-university",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ntu-master-of-arts-in-digital-humanities",
      "institution": "Nanyang Technological University",
      "name": "Master of Arts in Digital Humanities",
      "country": "sg",
      "city": "Singapore",
      "degree": "master",
      "directions": [
        "media-communication"
      ],
      "entryYear": null,
      "duration": {
        "min": 1,
        "max": 1,
        "requiresAssessment": false
      },
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 7,
          "alternatives": [],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.ntu.edu.sg/hass/master-of-arts-in-digital-humanities",
          "fields": [
            "name",
            "duration",
            "degree",
            "ielts"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ubc-master-of-business-administration",
      "institution": "The University of British Columbia",
      "name": "Master of Business Administration (MBA)",
      "country": "ca",
      "city": "Vancouver",
      "degree": "master",
      "directions": [
        "management"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.grad.ubc.ca/prospective-students/graduate-degree-programs/master-of-business-administration",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "uu-art-history",
      "institution": "Utrecht University",
      "name": "Art History",
      "country": "nl",
      "city": "Utrecht",
      "degree": "master",
      "directions": [
        "fine-art"
      ],
      "entryYear": null,
      "duration": {
        "min": 2,
        "max": 2
      },
      "tuition": {
        "amount": 21342,
        "currency": "EUR",
        "scope": "annual",
        "feeStatus": "non-EU/EEA",
        "year": "2026/2027",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": "en",
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.uu.nl/en/masters/art-history",
          "fields": [
            "name",
            "duration",
            "tuition",
            "teachingLanguage"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://www.uu.nl/en/masters/art-history/application-and-admission/degree-from-a-non-dutch-university",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "tum-ai-in-biomedicine-master-of-science-msc",
      "institution": "Technical University of Munich",
      "name": "AI in Biomedicine",
      "country": "de",
      "city": "Garching Course Language English",
      "degree": "master",
      "directions": [
        "ai",
        "biological-sciences"
      ],
      "entryYear": null,
      "duration": {
        "min": 2,
        "max": 2
      },
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": "en",
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.tum.de/en/studies/degree-programs/detail/ai-in-biomedicine-master-of-science-msc",
          "fields": [
            "name",
            "duration",
            "teachingLanguage"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "tum-ai-in-society",
      "institution": "Technical University of Munich",
      "name": "AI in Society",
      "country": "de",
      "city": "Munich",
      "degree": "master",
      "directions": [
        "social-sciences"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": "en",
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.tum.de/en/studies/degree-programs/detail/ai-in-society",
          "fields": [
            "name",
            "teachingLanguage"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "tum-agrosystem-sciences-master-of-science-msc",
      "institution": "Technical University of Munich",
      "name": "Agrosystem Sciences",
      "country": "de",
      "city": "Weihenstephan (Freising)",
      "degree": "master",
      "directions": [
        "environmental-science"
      ],
      "entryYear": null,
      "duration": {
        "min": 2,
        "max": 2
      },
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.tum.de/en/studies/degree-programs/detail/agrosystem-sciences-master-of-science-msc",
          "fields": [
            "name",
            "duration"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "tum-agricultural-biosciences-master-of-science-msc",
      "institution": "Technical University of Munich",
      "name": "Agricultural Biosciences",
      "country": "de",
      "city": "Weihenstephan (Freising)",
      "degree": "master",
      "directions": [
        "biological-sciences"
      ],
      "entryYear": null,
      "duration": {
        "min": 2,
        "max": 2
      },
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.tum.de/en/studies/degree-programs/detail/agricultural-biosciences-master-of-science-msc",
          "fields": [
            "name",
            "duration"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "uu-banking-and-finance",
      "institution": "Utrecht University",
      "name": "Banking and Finance",
      "country": "nl",
      "city": "Utrecht",
      "degree": "master",
      "directions": [
        "finance"
      ],
      "entryYear": null,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 21342,
        "currency": "EUR",
        "scope": "annual",
        "feeStatus": "non-EU/EEA",
        "year": "2026/2027",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": "en",
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.uu.nl/en/masters/banking-and-finance",
          "fields": [
            "name",
            "duration",
            "tuition",
            "teachingLanguage"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://www.uu.nl/en/masters/banking-and-finance/application-and-admission/degree-from-a-non-dutch-university",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "uu-business-development-and-entrepreneurship",
      "institution": "Utrecht University",
      "name": "Business Development and Entrepreneurship",
      "country": "nl",
      "city": "Utrecht",
      "degree": "master",
      "directions": [
        "management"
      ],
      "entryYear": null,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 21342,
        "currency": "EUR",
        "scope": "annual",
        "feeStatus": "non-EU/EEA",
        "year": "2026/2027",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": "en",
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.uu.nl/en/masters/business-development-and-entrepreneurship",
          "fields": [
            "name",
            "duration",
            "tuition",
            "teachingLanguage"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://www.uu.nl/en/masters/business-development-and-entrepreneurship/application-and-admission/degree-from-a-non-dutch-university",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "gla-dataanalytics",
      "institution": "University of Glasgow",
      "name": "Data Analytics MSc",
      "country": "uk",
      "city": "Glasgow",
      "degree": "master",
      "directions": [
        "data-science"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 34815,
        "currency": "GBP",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/2028",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": {
          "kind": "uk-class",
          "minimum": "2:1",
          "source": "program",
          "exceptionsPossible": false
        },
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 6,
              "reading": 6,
              "writing": 6,
              "speaking": 6
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-11-05",
          "label": {
            "zh-CN": "国际申请第1轮结束；可能提前招满",
            "en": "End of international round 1; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2026-12-17",
          "label": {
            "zh-CN": "国际申请第2轮结束；可能提前招满",
            "en": "End of international round 2; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-02-04",
          "label": {
            "zh-CN": "国际申请第3轮结束；可能提前招满",
            "en": "End of international round 3; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-03-25",
          "label": {
            "zh-CN": "国际申请第4轮结束；可能提前招满",
            "en": "End of international round 4; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-05-13",
          "label": {
            "zh-CN": "国际申请第5轮结束；可能提前招满",
            "en": "End of international round 5; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-07-08",
          "label": {
            "zh-CN": "国际申请第6轮结束；可能提前招满",
            "en": "End of international round 6; may fill early"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "需要大量数学背景，官网列至少20%大学数学学分；不能仅凭GPA判断。",
        "en": "A substantial mathematics background is needed; the page specifies at least 20% university mathematics credits."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.gla.ac.uk/postgraduate/taught/dataanalytics/",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "degree",
            "grade",
            "ielts",
            "tuition",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ubc-master-of-arts-economics",
      "institution": "The University of British Columbia",
      "name": "Master of Arts in Economics (MA)",
      "country": "ca",
      "city": "Vancouver",
      "degree": "master",
      "directions": [
        "economics"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "reading": 6,
              "writing": 6,
              "speaking": 6,
              "listening": 6
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.grad.ubc.ca/prospective-students/graduate-degree-programs/master-of-arts-economics",
          "fields": [
            "name",
            "ielts"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "uu-arts-and-society",
      "institution": "Utrecht University",
      "name": "Arts and Society",
      "country": "nl",
      "city": "Utrecht",
      "degree": "master",
      "directions": [
        "fine-art"
      ],
      "entryYear": null,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 21342,
        "currency": "EUR",
        "scope": "annual",
        "feeStatus": "non-EU/EEA",
        "year": "2026/2027",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": "en",
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.uu.nl/en/masters/arts-and-society",
          "fields": [
            "name",
            "duration",
            "tuition",
            "teachingLanguage"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://www.uu.nl/en/masters/arts-and-society/application-and-admission/degree-from-a-non-dutch-university",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ubc-master-of-data-science",
      "institution": "The University of British Columbia",
      "name": "Master of Data Science (MDS)",
      "country": "ca",
      "city": "Vancouver",
      "degree": "master",
      "directions": [
        "data-science"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.grad.ubc.ca/prospective-students/graduate-degree-programs/master-of-data-science",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ubc-master-of-engineering-civil-engineering",
      "institution": "The University of British Columbia",
      "name": "Master of Engineering in Civil Engineering (MEng)",
      "country": "ca",
      "city": "Vancouver",
      "degree": "master",
      "directions": [
        "civil-engineering"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.grad.ubc.ca/prospective-students/graduate-degree-programs/master-of-engineering-civil-engineering",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ubc-master-of-science-computer-science",
      "institution": "The University of British Columbia",
      "name": "Master of Science in Computer Science (MSc)",
      "country": "ca",
      "city": "Vancouver",
      "degree": "master",
      "directions": [
        "computer-science"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 7,
          "alternatives": [
            {
              "reading": 6.5,
              "writing": 6.5,
              "speaking": 6.5,
              "listening": 6.5
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.grad.ubc.ca/prospective-students/graduate-degree-programs/master-of-science-computer-science",
          "fields": [
            "name",
            "ielts"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ubc-master-of-business-analytics",
      "institution": "The University of British Columbia",
      "name": "Master of Business Analytics (MBAN)",
      "country": "ca",
      "city": "Vancouver",
      "degree": "master",
      "directions": [
        "business-analytics"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.grad.ubc.ca/prospective-students/graduate-degree-programs/master-of-business-analytics",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ubc-master-of-architecture",
      "institution": "The University of British Columbia",
      "name": "Master of Architecture (MARCH)",
      "country": "ca",
      "city": "Vancouver",
      "degree": "master",
      "directions": [
        "design"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 7,
          "alternatives": [
            {
              "reading": 6.5,
              "writing": 6.5,
              "speaking": 6.5,
              "listening": 6.5
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.grad.ubc.ca/prospective-students/graduate-degree-programs/master-of-architecture",
          "fields": [
            "name",
            "ielts"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ntu-master-of-science-in-sustainability-and-environmental-engineering",
      "institution": "Nanyang Technological University",
      "name": "Master of Science in Sustainability and Environmental Engineering",
      "country": "sg",
      "city": "Singapore",
      "degree": "master",
      "directions": [
        "engineering"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.ntu.edu.sg/education/graduate-programme/master-of-science-in-sustainability-and-environmental-engineering",
          "fields": [
            "name",
            "degree"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ntu-home",
      "institution": "Nanyang Technological University",
      "name": "Master in Management",
      "country": "sg",
      "city": "Singapore",
      "degree": "master",
      "directions": [
        "management"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.ntu.edu.sg/business/admissions/graduate-studies/master-in-management/home",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ntu-master-of-science-in-biobusiness-and-bioentrepreneurship-msbbb",
      "institution": "Nanyang Technological University",
      "name": "Master of Science in BioBusiness and BioEntrepreneurship (MSBBB)",
      "country": "sg",
      "city": "Singapore",
      "degree": "master",
      "directions": [
        "management"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.ntu.edu.sg/education/graduate-programme/master-of-science-in-biobusiness-and-bioentrepreneurship-msbbb",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ntu-master-of-science-in-engineering-management-programme",
      "institution": "Nanyang Technological University",
      "name": "Master of Science in Engineering Management",
      "country": "sg",
      "city": "Singapore",
      "degree": "master",
      "directions": [
        "management"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": {
        "amount": 58950,
        "currency": "SGD",
        "scope": "full-program",
        "feeStatus": "program-fee-including-GST",
        "year": "AY2027",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.ntu.edu.sg/pace/for-individuals/ntu-interdisciplinary-graduate-programme/Master-of-Science-in-Engineering-Management-Programme",
          "fields": [
            "name",
            "tuition"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ntu-master-of-media-and-communication",
      "institution": "Nanyang Technological University",
      "name": "Master of Media and Communication (MMC)",
      "country": "sg",
      "city": "Singapore",
      "degree": "master",
      "directions": [
        "media-communication"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 6,
              "reading": 6,
              "writing": 6,
              "speaking": 6
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true,
        "work": {
          "minimumYears": 1,
          "internshipsExcluded": true,
          "source": "program"
        }
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "需至少一年工作经验，实习不计入；已核实雅思总分6.5及单项6.0。",
        "en": "At least one year of work is required; internships do not count. IELTS 6.5 overall and 6.0 components were checked."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.ntu.edu.sg/education/graduate-programme/master-of-media-and-communication",
          "fields": [
            "name",
            "degree",
            "ielts",
            "work"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ntu-master-in-museums-studies-and-curatorial-practices",
      "institution": "Nanyang Technological University",
      "name": "Master of Arts in Museum Studies and Curatorial Practices",
      "country": "sg",
      "city": "Singapore",
      "degree": "master",
      "directions": [
        "design"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.ntu.edu.sg/education/graduate-programme/master-in-museums-studies-and-curatorial-practices",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ntu-master-of-science-in-applied-materials-analytics",
      "institution": "Nanyang Technological University",
      "name": "Master of Science in Applied Materials Analytics",
      "country": "sg",
      "city": "Singapore",
      "degree": "master",
      "directions": [
        "engineering"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.ntu.edu.sg/education/graduate-programme/master-of-science-in-applied-materials-analytics",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ntu-master-of-science-ai-in-medicine-",
      "institution": "Nanyang Technological University",
      "name": "Master of Science (AI in Medicine)",
      "country": "sg",
      "city": "Singapore",
      "degree": "master",
      "directions": [
        "engineering"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.ntu.edu.sg/education/graduate-programme/master-of-science-(ai-in-medicine)",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "columbia-project-management",
      "institution": "Columbia University",
      "name": "Project Management",
      "country": "us",
      "city": "New York",
      "degree": "master",
      "directions": [
        "management"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://sps.columbia.edu/academics/masters/project-management",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://sps.columbia.edu/academics/masters/project-management/admissions",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ntu-master-of-science-robotics-and-intelligent-systems-",
      "institution": "Nanyang Technological University",
      "name": "Master of Science (Robotics and Intelligent Systems)",
      "country": "sg",
      "city": "Singapore",
      "degree": "master",
      "directions": [
        "engineering"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.ntu.edu.sg/education/graduate-programme/master-of-science-(robotics-and-intelligent-systems)",
          "fields": [
            "name",
            "degree"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ntu-master-of-science-in-enterprise-artificial-intelligence-programme",
      "institution": "Nanyang Technological University",
      "name": "Master of Science in Enterprise Artificial Intelligence",
      "country": "sg",
      "city": "Singapore",
      "degree": "master",
      "directions": [
        "ai"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.ntu.edu.sg/pace/for-individuals/ntu-interdisciplinary-graduate-programme/Master-of-Science-In-Enterprise-Artificial-Intelligence-Programme",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "unsw-master-of-design",
      "institution": "UNSW Sydney",
      "name": "Master of Design",
      "country": "au",
      "city": "Sydney",
      "degree": "master",
      "directions": [
        "design"
      ],
      "entryYear": null,
      "duration": {
        "min": 2,
        "max": 2,
        "requiresAssessment": true
      },
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.unsw.edu.au/study/postgraduate/master-of-design",
          "fields": [
            "name",
            "duration"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "unsw-master-of-information-technology",
      "institution": "UNSW Sydney",
      "name": "Master of Information Technology",
      "country": "au",
      "city": "Sydney",
      "degree": "master",
      "directions": [
        "information-systems"
      ],
      "entryYear": null,
      "duration": {
        "min": 2,
        "max": 2,
        "requiresAssessment": true
      },
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.unsw.edu.au/study/postgraduate/master-of-information-technology",
          "fields": [
            "name",
            "duration"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "columbia-nonprofit-management",
      "institution": "Columbia University",
      "name": "Nonprofit Management",
      "country": "us",
      "city": "New York",
      "degree": "master",
      "directions": [
        "management"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://sps.columbia.edu/index%2Ephp/academics/masters/nonprofit-management",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://sps.columbia.edu/index%2Ephp/academics/masters/nonprofit-management/admissions",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "unsw-master-of-engineering-science",
      "institution": "UNSW Sydney",
      "name": "Master of Engineering Science",
      "country": "au",
      "city": "Sydney",
      "degree": "master",
      "directions": [
        "engineering"
      ],
      "entryYear": null,
      "duration": {
        "min": 2,
        "max": 2,
        "requiresAssessment": true
      },
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.unsw.edu.au/study/postgraduate/master-of-engineering-science",
          "fields": [
            "name",
            "duration"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ntu-master-of-science-in-nanotechnology-and-nanoscience",
      "institution": "Nanyang Technological University",
      "name": "Master of Science in Nanotechnology and Nanoscience",
      "country": "sg",
      "city": "Singapore",
      "degree": "master",
      "directions": [
        "engineering"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.ntu.edu.sg/pace/for-individuals/ntu-interdisciplinary-graduate-programme/Master-of-Science-in-Nanotechnology-and-Nanoscience",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ntu-msc-in-game-design-art-and-technology",
      "institution": "Nanyang Technological University",
      "name": "MSc in Game Design, Art and Technology",
      "country": "sg",
      "city": "Singapore",
      "degree": "master",
      "directions": [
        "design"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.ntu.edu.sg/adm/programmes/graduate-admissions/msc-in-game-design-art-and-technology",
          "fields": [
            "name",
            "degree"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "columbia-bioethics",
      "institution": "Columbia University",
      "name": "Bioethics",
      "country": "us",
      "city": "New York",
      "degree": "master",
      "directions": [
        "social-sciences"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://sps.columbia.edu/academics/masters/bioethics",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://sps.columbia.edu/academics/masters/bioethics/admissions",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "columbia-information-knowledge-strategy-ikns",
      "institution": "Columbia University",
      "name": "Information & Knowledge Strategy (IKNS)",
      "country": "us",
      "city": "New York",
      "degree": "master",
      "directions": [
        "management"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://sps.columbia.edu/academics/masters/information-knowledge-strategy-ikns",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://sps.columbia.edu/admissions/masters-degree-applicants",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "columbia-negotiation-and-conflict-resolution",
      "institution": "Columbia University",
      "name": "Negotiation and Conflict Resolution",
      "country": "us",
      "city": "New York",
      "degree": "master",
      "directions": [
        "social-sciences"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://sps.columbia.edu/academics/masters/negotiation-and-conflict-resolution",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://sps.columbia.edu/academics/masters/negotiation-and-conflict-resolution/admissions",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "unsw-master-of-commerce",
      "institution": "UNSW Sydney",
      "name": "Master of Commerce",
      "country": "au",
      "city": "Sydney",
      "degree": "master",
      "directions": [
        "management"
      ],
      "entryYear": null,
      "duration": {
        "min": 1.7,
        "max": 1.7,
        "requiresAssessment": true
      },
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.unsw.edu.au/study/postgraduate/master-of-commerce",
          "fields": [
            "name",
            "duration"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "columbia-insurance-management",
      "institution": "Columbia University",
      "name": "Insurance Management",
      "country": "us",
      "city": "New York",
      "degree": "master",
      "directions": [
        "management"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://sps.columbia.edu/index%2ephp/academics/masters/insurance-management",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://sps.columbia.edu/index%2ephp/academics/masters/insurance-management/admissions",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "columbia-applied-analytics",
      "institution": "Columbia University",
      "name": "Applied Analytics",
      "country": "us",
      "city": "New York",
      "degree": "master",
      "directions": [
        "business-analytics"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://sps.columbia.edu/academics/masters/applied-analytics",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://sps.columbia.edu/academics/masters/applied-analytics/admissions",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "columbia-biodiversity-data-analytics",
      "institution": "Columbia University",
      "name": "Biodiversity Data Analytics",
      "country": "us",
      "city": "New York",
      "degree": "master",
      "directions": [
        "data-science"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://sps.columbia.edu/index%2ephp/academics/masters/biodiversity-data-analytics",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://sps.columbia.edu/index%2ephp/academics/masters/biodiversity-data-analytics/admissions",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ntu-master-by-coursework",
      "institution": "Nanyang Technological University",
      "name": "Master of Science in Environmental Sustainability Science",
      "country": "sg",
      "city": "Singapore",
      "degree": "master",
      "directions": [
        "environmental-science"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.ntu.edu.sg/ase/admissions/graduate-programmes/master-by-coursework",
          "fields": [
            "name",
            "degree"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "columbia-sports-management",
      "institution": "Columbia University",
      "name": "Sports Management",
      "country": "us",
      "city": "New York",
      "degree": "master",
      "directions": [
        "management"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://sps.columbia.edu/index%2Ephp/academics/masters/sports-management",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://sps.columbia.edu/index%2Ephp/academics/masters/sports-management/admissions",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "columbia-enterprise-risk-management",
      "institution": "Columbia University",
      "name": "Enterprise Risk Management",
      "country": "us",
      "city": "New York",
      "degree": "master",
      "directions": [
        "management"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://sps.columbia.edu/academics/masters/enterprise-risk-management",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://sps.columbia.edu/academics/masters/enterprise-risk-management/admissions",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "columbia-narrative-medicine",
      "institution": "Columbia University",
      "name": "Narrative Medicine",
      "country": "us",
      "city": "New York",
      "degree": "master",
      "directions": [
        "management"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://sps.columbia.edu/academics/masters/narrative-medicine",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://sps.columbia.edu/academics/masters/narrative-medicine/admissions",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "columbia-human-capital-management",
      "institution": "Columbia University",
      "name": "Human Capital Management",
      "country": "us",
      "city": "New York",
      "degree": "master",
      "directions": [
        "management"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://sps.columbia.edu/index%2ephp/academics/masters/human-capital-management",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://sps.columbia.edu/index%2ephp/academics/masters/human-capital-management/admissions",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "columbia-construction-administration",
      "institution": "Columbia University",
      "name": "Construction Administration",
      "country": "us",
      "city": "New York",
      "degree": "master",
      "directions": [
        "management"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://sps.columbia.edu/academics/masters/construction-administration",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://sps.columbia.edu/admissions/masters-degree-applicants",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "columbia-actuarial-science",
      "institution": "Columbia University",
      "name": "Actuarial Science",
      "country": "us",
      "city": "New York",
      "degree": "master",
      "directions": [
        "finance"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://sps.columbia.edu/academics/masters/actuarial-science",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://sps.columbia.edu/academics/masters/actuarial-science/admissions",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "unsw-master-of-finance",
      "institution": "UNSW Sydney",
      "name": "Master of Finance",
      "country": "au",
      "city": "Sydney",
      "degree": "master",
      "directions": [
        "finance"
      ],
      "entryYear": null,
      "duration": {
        "min": 1,
        "max": 2,
        "requiresAssessment": true
      },
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.unsw.edu.au/study/postgraduate/master-of-finance",
          "fields": [
            "name",
            "duration"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "unsw-master-of-professional-accounting",
      "institution": "UNSW Sydney",
      "name": "Master of Professional Accounting",
      "country": "au",
      "city": "Sydney",
      "degree": "master",
      "directions": [
        "finance"
      ],
      "entryYear": null,
      "duration": {
        "min": 1.7,
        "max": 1.7,
        "requiresAssessment": true
      },
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.unsw.edu.au/study/postgraduate/master-of-professional-accounting",
          "fields": [
            "name",
            "duration"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "columbia-technology-management",
      "institution": "Columbia University",
      "name": "Technology Management",
      "country": "us",
      "city": "New York",
      "degree": "master",
      "directions": [
        "management"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://sps.columbia.edu/academics/masters/technology-management",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://sps.columbia.edu/academics/masters/technology-management/admissions",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "unsw-master-of-architecture",
      "institution": "UNSW Sydney",
      "name": "Master of Architecture",
      "country": "au",
      "city": "Sydney",
      "degree": "master",
      "directions": [
        "design"
      ],
      "entryYear": null,
      "duration": {
        "min": 2,
        "max": 2,
        "requiresAssessment": true
      },
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.unsw.edu.au/study/postgraduate/master-of-architecture",
          "fields": [
            "name",
            "duration"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "hkust-msc-meng-disc",
      "institution": "The Hong Kong University of Science and Technology",
      "name": "Master of Science in Digital and Sustainable Cities",
      "country": "hk",
      "city": "Hong Kong",
      "degree": "master",
      "directions": [
        "engineering"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1,
        "requiresAssessment": true
      },
      "tuition": {
        "amount": 270000,
        "currency": "HKD",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/28",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 5.5,
              "reading": 5.5,
              "writing": 5.5,
              "speaking": 5.5
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-12-15",
          "label": {
            "zh-CN": "2027秋季非本地全日制第1轮",
            "en": "2027 fall non-local full-time round 1"
          },
          "source": "program"
        },
        {
          "date": "2027-04-01",
          "label": {
            "zh-CN": "2027秋季非本地全日制第2轮",
            "en": "2027 fall non-local full-time round 2"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://prog-crs.hkust.edu.hk/pgprog/2027-28/msc-meng-disc",
          "fields": [
            "name",
            "duration",
            "tuition",
            "entryYear",
            "degree",
            "ielts",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "hkust-msc-ic",
      "institution": "The Hong Kong University of Science and Technology",
      "name": "Master of Science in Integrated Circuits",
      "country": "hk",
      "city": "Hong Kong",
      "degree": "master",
      "directions": [
        "electrical-engineering"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1,
        "requiresAssessment": true
      },
      "tuition": {
        "amount": 298000,
        "currency": "HKD",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/28",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 5.5,
              "reading": 5.5,
              "writing": 5.5,
              "speaking": 5.5
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-12-01",
          "label": {
            "zh-CN": "2027秋季非本地全日制第1轮",
            "en": "2027 fall non-local full-time round 1"
          },
          "source": "program"
        },
        {
          "date": "2027-04-01",
          "label": {
            "zh-CN": "2027秋季非本地全日制第2轮",
            "en": "2027 fall non-local full-time round 2"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://prog-crs.hkust.edu.hk/pgprog/2027-28/msc-ic",
          "fields": [
            "name",
            "duration",
            "tuition",
            "entryYear",
            "degree",
            "ielts",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "gla-humanrightsinternationalpolitics",
      "institution": "University of Glasgow",
      "name": "Human Rights & International Politics MSc",
      "country": "uk",
      "city": "Glasgow",
      "degree": "master",
      "directions": [
        "social-sciences"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 28275,
        "currency": "GBP",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/2028",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": {
          "kind": "uk-class",
          "minimum": "2:1",
          "source": "program",
          "exceptionsPossible": true
        },
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 6,
              "reading": 6,
              "writing": 6,
              "speaking": 6
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-11-05",
          "label": {
            "zh-CN": "国际申请第1轮结束；可能提前招满",
            "en": "End of international round 1; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2026-12-17",
          "label": {
            "zh-CN": "国际申请第2轮结束；可能提前招满",
            "en": "End of international round 2; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-02-04",
          "label": {
            "zh-CN": "国际申请第3轮结束；可能提前招满",
            "en": "End of international round 3; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-03-25",
          "label": {
            "zh-CN": "国际申请第4轮结束；可能提前招满",
            "en": "End of international round 4; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-05-13",
          "label": {
            "zh-CN": "国际申请第5轮结束；可能提前招满",
            "en": "End of international round 5; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-07-08",
          "label": {
            "zh-CN": "国际申请第6轮结束；可能提前招满",
            "en": "End of international round 6; may fill early"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.gla.ac.uk/postgraduate/taught/humanrightsinternationalpolitics/",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "degree",
            "grade",
            "ielts",
            "tuition",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "gla-managementmsc",
      "institution": "University of Glasgow",
      "name": "Management MSc",
      "country": "uk",
      "city": "Glasgow",
      "degree": "master",
      "directions": [
        "management"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 37089,
        "currency": "GBP",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/2028",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": {
          "kind": "uk-class",
          "minimum": "2:1",
          "source": "program",
          "exceptionsPossible": false
        },
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 6,
              "reading": 6,
              "writing": 6,
              "speaking": 6
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-11-05",
          "label": {
            "zh-CN": "国际申请第1轮结束；可能提前招满",
            "en": "End of international round 1; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2026-12-17",
          "label": {
            "zh-CN": "国际申请第2轮结束；可能提前招满",
            "en": "End of international round 2; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-02-04",
          "label": {
            "zh-CN": "国际申请第3轮结束；可能提前招满",
            "en": "End of international round 3; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-03-25",
          "label": {
            "zh-CN": "国际申请第4轮结束；可能提前招满",
            "en": "End of international round 4; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-05-13",
          "label": {
            "zh-CN": "国际申请第5轮结束；可能提前招满",
            "en": "End of international round 5; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-07-08",
          "label": {
            "zh-CN": "国际申请第6轮结束；可能提前招满",
            "en": "End of international round 6; may fill early"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "该通用管理路线面向本科非商科管理背景，需逐项核对。",
        "en": "This generalist route targets graduates outside business and management; verify background fit."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.gla.ac.uk/postgraduate/taught/managementmsc/",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "degree",
            "grade",
            "subject",
            "ielts",
            "tuition",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "gla-mediamanagement",
      "institution": "University of Glasgow",
      "name": "Media Management MSc",
      "country": "uk",
      "city": "Glasgow",
      "degree": "master",
      "directions": [
        "media-communication"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 31515,
        "currency": "GBP",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/2028",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": {
          "kind": "uk-class",
          "minimum": "2:1",
          "source": "program",
          "exceptionsPossible": true
        },
        "subject": {
          "kind": "any",
          "source": "program"
        },
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 6,
              "reading": 6,
              "writing": 6,
              "speaking": 6
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-11-05",
          "label": {
            "zh-CN": "国际申请第1轮结束；可能提前招满",
            "en": "End of international round 1; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2026-12-17",
          "label": {
            "zh-CN": "国际申请第2轮结束；可能提前招满",
            "en": "End of international round 2; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-02-04",
          "label": {
            "zh-CN": "国际申请第3轮结束；可能提前招满",
            "en": "End of international round 3; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-03-25",
          "label": {
            "zh-CN": "国际申请第4轮结束；可能提前招满",
            "en": "End of international round 4; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-05-13",
          "label": {
            "zh-CN": "国际申请第5轮结束；可能提前招满",
            "en": "End of international round 5; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-07-08",
          "label": {
            "zh-CN": "国际申请第6轮结束；可能提前招满",
            "en": "End of international round 6; may fill early"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.gla.ac.uk/postgraduate/taught/mediamanagement/",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "degree",
            "grade",
            "subject",
            "ielts",
            "tuition",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "gla-mechanicalengineering",
      "institution": "University of Glasgow",
      "name": "Mechanical Engineering MSc",
      "country": "uk",
      "city": "Glasgow",
      "degree": "master",
      "directions": [
        "mechanical-engineering"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 34815,
        "currency": "GBP",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/2028",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": {
          "kind": "uk-class",
          "minimum": "2:1",
          "source": "program",
          "exceptionsPossible": true
        },
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 6,
              "reading": 6,
              "writing": 6,
              "speaking": 6
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-11-05",
          "label": {
            "zh-CN": "国际申请第1轮结束；可能提前招满",
            "en": "End of international round 1; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2026-12-17",
          "label": {
            "zh-CN": "国际申请第2轮结束；可能提前招满",
            "en": "End of international round 2; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-02-04",
          "label": {
            "zh-CN": "国际申请第3轮结束；可能提前招满",
            "en": "End of international round 3; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-03-25",
          "label": {
            "zh-CN": "国际申请第4轮结束；可能提前招满",
            "en": "End of international round 4; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-05-13",
          "label": {
            "zh-CN": "国际申请第5轮结束；可能提前招满",
            "en": "End of international round 5; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-07-08",
          "label": {
            "zh-CN": "国际申请第6轮结束；可能提前招满",
            "en": "End of international round 6; may fill early"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.gla.ac.uk/postgraduate/taught/mechanicalengineering/",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "degree",
            "grade",
            "ielts",
            "tuition",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "unsw-master-of-development-studies",
      "institution": "UNSW Sydney",
      "name": "Master of Development Studies",
      "country": "au",
      "city": "Sydney",
      "degree": "master",
      "directions": [
        "social-sciences"
      ],
      "entryYear": null,
      "duration": {
        "min": 2,
        "max": 2,
        "requiresAssessment": true
      },
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.unsw.edu.au/study/postgraduate/master-of-development-studies",
          "fields": [
            "name",
            "duration"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "hkust-msc-drap",
      "institution": "The Hong Kong University of Science and Technology",
      "name": "Master of Science in Drug Regulatory Affairs and Policy",
      "country": "hk",
      "city": "Hong Kong",
      "degree": "master",
      "directions": [
        "public-policy"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1,
        "requiresAssessment": true
      },
      "tuition": {
        "amount": 330000,
        "currency": "HKD",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/28",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 5.5,
              "reading": 5.5,
              "writing": 5.5,
              "speaking": 5.5
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2027-06-01",
          "label": {
            "zh-CN": "2027秋季非本地全日制申请截止",
            "en": "2027 fall non-local full-time deadline"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://prog-crs.hkust.edu.hk/pgprog/2027-28/msc-drap",
          "fields": [
            "name",
            "duration",
            "tuition",
            "entryYear",
            "degree",
            "ielts",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "hkust-pgd-msc-ciem",
      "institution": "The Hong Kong University of Science and Technology",
      "name": "Master of Science in Civil Infrastructural Engineering and Management",
      "country": "hk",
      "city": "Hong Kong",
      "degree": "master",
      "directions": [
        "civil-engineering"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1.5,
        "requiresAssessment": true
      },
      "tuition": {
        "amount": 210000,
        "currency": "HKD",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/28",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 5.5,
              "reading": 5.5,
              "writing": 5.5,
              "speaking": 5.5
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-12-15",
          "label": {
            "zh-CN": "2027秋季非本地全日制第1轮",
            "en": "2027 fall non-local full-time round 1"
          },
          "source": "program"
        },
        {
          "date": "2027-04-01",
          "label": {
            "zh-CN": "2027秋季非本地全日制第2轮",
            "en": "2027 fall non-local full-time round 2"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://prog-crs.hkust.edu.hk/pgprog/2027-28/pgd-msc-ciem",
          "fields": [
            "name",
            "duration",
            "tuition",
            "entryYear",
            "degree",
            "ielts",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "gla-filmtelevisionstudies",
      "institution": "University of Glasgow",
      "name": "Film & Television Studies MLitt",
      "country": "uk",
      "city": "Glasgow",
      "degree": "master",
      "directions": [
        "film-media"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 28275,
        "currency": "GBP",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/2028",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": {
          "kind": "uk-class",
          "minimum": "2:1",
          "source": "program",
          "exceptionsPossible": true
        },
        "subject": {
          "kind": "any",
          "source": "program"
        },
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 6,
              "reading": 6,
              "writing": 6,
              "speaking": 6
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-11-05",
          "label": {
            "zh-CN": "国际申请第1轮结束；可能提前招满",
            "en": "End of international round 1; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2026-12-17",
          "label": {
            "zh-CN": "国际申请第2轮结束；可能提前招满",
            "en": "End of international round 2; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-02-04",
          "label": {
            "zh-CN": "国际申请第3轮结束；可能提前招满",
            "en": "End of international round 3; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-03-25",
          "label": {
            "zh-CN": "国际申请第4轮结束；可能提前招满",
            "en": "End of international round 4; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-05-13",
          "label": {
            "zh-CN": "国际申请第5轮结束；可能提前招满",
            "en": "End of international round 5; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-07-08",
          "label": {
            "zh-CN": "国际申请第6轮结束；可能提前招满",
            "en": "End of international round 6; may fill early"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.gla.ac.uk/postgraduate/taught/filmtelevisionstudies/",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "degree",
            "grade",
            "subject",
            "ielts",
            "tuition",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "unsw-master-of-international-relations",
      "institution": "UNSW Sydney",
      "name": "Master of International Relations",
      "country": "au",
      "city": "Sydney",
      "degree": "master",
      "directions": [
        "international-relations"
      ],
      "entryYear": null,
      "duration": {
        "min": 2,
        "max": 2,
        "requiresAssessment": true
      },
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.unsw.edu.au/study/postgraduate/master-of-international-relations",
          "fields": [
            "name",
            "duration"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "hkust-msc-bdt",
      "institution": "The Hong Kong University of Science and Technology",
      "name": "Master of Science in Big Data Technology",
      "country": "hk",
      "city": "Hong Kong",
      "degree": "master",
      "directions": [
        "data-science"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1,
        "requiresAssessment": true
      },
      "tuition": {
        "amount": 350000,
        "currency": "HKD",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/28",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 5.5,
              "reading": 5.5,
              "writing": 5.5,
              "speaking": 5.5
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-12-01",
          "label": {
            "zh-CN": "2027秋季非本地全日制第1轮",
            "en": "2027 fall non-local full-time round 1"
          },
          "source": "program"
        },
        {
          "date": "2027-03-01",
          "label": {
            "zh-CN": "2027秋季非本地全日制第2轮",
            "en": "2027 fall non-local full-time round 2"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://prog-crs.hkust.edu.hk/pgprog/2027-28/msc-bdt",
          "fields": [
            "name",
            "duration",
            "tuition",
            "entryYear",
            "degree",
            "ielts",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "gla-internationalrelations",
      "institution": "University of Glasgow",
      "name": "International Relations MSc",
      "country": "uk",
      "city": "Glasgow",
      "degree": "master",
      "directions": [
        "international-relations"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1
      },
      "tuition": {
        "amount": 28275,
        "currency": "GBP",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/2028",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": {
          "kind": "uk-class",
          "minimum": "2:1",
          "source": "program",
          "exceptionsPossible": true
        },
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 6,
              "reading": 6,
              "writing": 6,
              "speaking": 6
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-11-05",
          "label": {
            "zh-CN": "国际申请第1轮结束；可能提前招满",
            "en": "End of international round 1; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2026-12-17",
          "label": {
            "zh-CN": "国际申请第2轮结束；可能提前招满",
            "en": "End of international round 2; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-02-04",
          "label": {
            "zh-CN": "国际申请第3轮结束；可能提前招满",
            "en": "End of international round 3; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-03-25",
          "label": {
            "zh-CN": "国际申请第4轮结束；可能提前招满",
            "en": "End of international round 4; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-05-13",
          "label": {
            "zh-CN": "国际申请第5轮结束；可能提前招满",
            "en": "End of international round 5; may fill early"
          },
          "source": "program"
        },
        {
          "date": "2027-07-08",
          "label": {
            "zh-CN": "国际申请第6轮结束；可能提前招满",
            "en": "End of international round 6; may fill early"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.gla.ac.uk/postgraduate/taught/internationalrelations/",
          "fields": [
            "name",
            "duration",
            "entryYear",
            "degree",
            "grade",
            "ielts",
            "tuition",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "hkust-msc-tle",
      "institution": "The Hong Kong University of Science and Technology",
      "name": "Master of Science in Technology Leadership and Entrepreneurship",
      "country": "hk",
      "city": "Hong Kong",
      "degree": "master",
      "directions": [
        "engineering"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1.5,
        "max": 1.5,
        "requiresAssessment": true
      },
      "tuition": {
        "amount": 300000,
        "currency": "HKD",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/28",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 5.5,
              "reading": 5.5,
              "writing": 5.5,
              "speaking": 5.5
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2027-04-30",
          "label": {
            "zh-CN": "2027秋季非本地全日制申请截止",
            "en": "2027 fall non-local full-time deadline"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://prog-crs.hkust.edu.hk/pgprog/2027-28/msc-tle",
          "fields": [
            "name",
            "duration",
            "tuition",
            "entryYear",
            "degree",
            "ielts",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "hkust-msc-phys",
      "institution": "The Hong Kong University of Science and Technology",
      "name": "Master of Science in Physics",
      "country": "hk",
      "city": "Hong Kong",
      "degree": "master",
      "directions": [
        "physical-sciences"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1,
        "requiresAssessment": true
      },
      "tuition": {
        "amount": 190000,
        "currency": "HKD",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/28",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 5.5,
              "reading": 5.5,
              "writing": 5.5,
              "speaking": 5.5
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2027-06-01",
          "label": {
            "zh-CN": "2027秋季非本地全日制申请截止",
            "en": "2027 fall non-local full-time deadline"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://prog-crs.hkust.edu.hk/pgprog/2027-28/msc-phys",
          "fields": [
            "name",
            "duration",
            "tuition",
            "entryYear",
            "degree",
            "ielts",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "hkust-msc-cee",
      "institution": "The Hong Kong University of Science and Technology",
      "name": "Master of Science in Chemical and Energy Engineering",
      "country": "hk",
      "city": "Hong Kong",
      "degree": "master",
      "directions": [
        "engineering"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1,
        "requiresAssessment": true
      },
      "tuition": {
        "amount": 229000,
        "currency": "HKD",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/28",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 5.5,
              "reading": 5.5,
              "writing": 5.5,
              "speaking": 5.5
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-12-01",
          "label": {
            "zh-CN": "2027秋季非本地全日制第1轮",
            "en": "2027 fall non-local full-time round 1"
          },
          "source": "program"
        },
        {
          "date": "2027-03-01",
          "label": {
            "zh-CN": "2027秋季非本地全日制第2轮",
            "en": "2027 fall non-local full-time round 2"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://prog-crs.hkust.edu.hk/pgprog/2027-28/msc-cee",
          "fields": [
            "name",
            "duration",
            "tuition",
            "entryYear",
            "degree",
            "ielts",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "hkust-msc-behi",
      "institution": "The Hong Kong University of Science and Technology",
      "name": "Master of Science in Biomolecular Engineering and Health Informatics",
      "country": "hk",
      "city": "Hong Kong",
      "degree": "master",
      "directions": [
        "engineering"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1,
        "requiresAssessment": false
      },
      "tuition": {
        "amount": 229000,
        "currency": "HKD",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/28",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "listening": 5.5,
              "reading": 5.5,
              "writing": 5.5,
              "speaking": 5.5
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2026-12-01",
          "label": {
            "zh-CN": "2027秋季非本地全日制第1轮",
            "en": "2027 fall non-local full-time round 1"
          },
          "source": "program"
        },
        {
          "date": "2027-02-15",
          "label": {
            "zh-CN": "2027秋季非本地全日制第2轮",
            "en": "2027 fall non-local full-time round 2"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://prog-crs.hkust.edu.hk/pgprog/2027-28/msc-behi",
          "fields": [
            "name",
            "duration",
            "tuition",
            "entryYear",
            "degree",
            "ielts",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "columbia-sustainability-science",
      "institution": "Columbia University",
      "name": "Master of Science in Sustainability Science",
      "country": "us",
      "city": "New York",
      "degree": "master",
      "directions": [
        "environmental-science"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://science.sps.columbia.edu/",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://sps.columbia.edu/admissions/masters-degree-applicants",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "hkust-msc-gcs",
      "institution": "The Hong Kong University of Science and Technology",
      "name": "Master of Science in Global China Studies",
      "country": "hk",
      "city": "Hong Kong",
      "degree": "master",
      "directions": [
        "social-sciences"
      ],
      "entryYear": 2027,
      "duration": {
        "min": 1,
        "max": 1,
        "requiresAssessment": true
      },
      "tuition": {
        "amount": 170000,
        "currency": "HKD",
        "scope": "full-program",
        "feeStatus": "international",
        "year": "2027/28",
        "source": "program"
      },
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": "bachelor",
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [
        {
          "date": "2027-05-01",
          "label": {
            "zh-CN": "2027秋季非本地全日制申请截止",
            "en": "2027 fall non-local full-time deadline"
          },
          "source": "program"
        }
      ],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://prog-crs.hkust.edu.hk/pgprog/2027-28/msc-gcs",
          "fields": [
            "name",
            "duration",
            "tuition",
            "entryYear",
            "degree",
            "deadlines"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "columbia-strategic-communication",
      "institution": "Columbia University",
      "name": "Strategic Communication",
      "country": "us",
      "city": "New York",
      "degree": "master",
      "directions": [
        "media-communication"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://sps.columbia.edu/academics/masters/strategic-communication",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://sps.columbia.edu/academics/masters/strategic-communication/admissions",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "columbia-sustainability-management",
      "institution": "Columbia University",
      "name": "Master of Science in Sustainability Management",
      "country": "us",
      "city": "New York",
      "degree": "master",
      "directions": [
        "management"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://sustainability.sps.columbia.edu/",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://sps.columbia.edu/admissions/masters-degree-applicants",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ubc-master-of-engineering-electrical-computer-engineering",
      "institution": "The University of British Columbia",
      "name": "Master of Engineering in Electrical and Computer Engineering (MEng)",
      "country": "ca",
      "city": "Vancouver",
      "degree": "master",
      "directions": [
        "electrical-engineering"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.grad.ubc.ca/prospective-students/graduate-degree-programs/master-of-engineering-electrical-computer-engineering",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ubc-master-of-arts-cinema-media-studies",
      "institution": "The University of British Columbia",
      "name": "Master of Arts in Cinema and Media Studies (MA)",
      "country": "ca",
      "city": "Vancouver",
      "degree": "master",
      "directions": [
        "film-media"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 7,
          "alternatives": [
            {
              "reading": 6,
              "writing": 6,
              "speaking": 6,
              "listening": 6
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.grad.ubc.ca/prospective-students/graduate-degree-programs/master-of-arts-cinema-media-studies",
          "fields": [
            "name",
            "ielts"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ubc-master-of-management",
      "institution": "The University of British Columbia",
      "name": "Master of Management (MM)",
      "country": "ca",
      "city": "Vancouver",
      "degree": "master",
      "directions": [
        "management"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.grad.ubc.ca/prospective-students/graduate-degree-programs/master-of-management",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ubc-master-of-digital-media",
      "institution": "The University of British Columbia",
      "name": "Master of Digital Media",
      "country": "ca",
      "city": "Vancouver",
      "degree": "master",
      "directions": [
        "media-communication"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.grad.ubc.ca/prospective-students/graduate-degree-programs/master-of-digital-media",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ubc-master-of-fine-arts-creative-writing",
      "institution": "The University of British Columbia",
      "name": "Master of Fine Arts in Creative Writing (MFA)",
      "country": "ca",
      "city": "Vancouver",
      "degree": "master",
      "directions": [
        "fine-art"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "reading": 6,
              "writing": 6,
              "speaking": 6,
              "listening": 6
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.grad.ubc.ca/prospective-students/graduate-degree-programs/master-of-fine-arts-creative-writing",
          "fields": [
            "name",
            "ielts"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "columbia-political-analytics",
      "institution": "Columbia University",
      "name": "Political Analytics",
      "country": "us",
      "city": "New York",
      "degree": "master",
      "directions": [
        "social-sciences"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://sps.columbia.edu/academics/masters/political-analytics",
          "fields": [
            "name"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://sps.columbia.edu/academics/masters/political-analytics/admissions",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "ubc-master-of-arts-art-history",
      "institution": "The University of British Columbia",
      "name": "Master of Arts in Art History (MA)",
      "country": "ca",
      "city": "Vancouver",
      "degree": "master",
      "directions": [
        "fine-art"
      ],
      "entryYear": null,
      "duration": null,
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": null,
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": {
          "overall": 6.5,
          "alternatives": [
            {
              "reading": 6,
              "writing": 6,
              "speaking": 6,
              "listening": 6
            }
          ],
          "source": "program"
        },
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.grad.ubc.ca/prospective-students/graduate-degree-programs/master-of-arts-art-history",
          "fields": [
            "name",
            "ielts"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "sciencespo-environmental-policy",
      "institution": "Sciences Po",
      "name": "Master in Environmental Policy",
      "country": "fr",
      "city": "Paris",
      "degree": "master",
      "directions": [
        "public-policy"
      ],
      "entryYear": null,
      "duration": {
        "min": 2,
        "max": 2
      },
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": "en",
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.sciencespo.fr/psia/academics/masters/master-environmental-policy/",
          "fields": [
            "name",
            "duration",
            "teachingLanguage"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://www.sciencespo.fr/psia/admissions/",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "sciencespo-international-development",
      "institution": "Sciences Po",
      "name": "Master in International Development",
      "country": "fr",
      "city": "Paris",
      "degree": "master",
      "directions": [
        "social-sciences"
      ],
      "entryYear": null,
      "duration": {
        "min": 2,
        "max": 2
      },
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": "en",
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.sciencespo.fr/psia/academics/masters/master-international-development/",
          "fields": [
            "name",
            "duration",
            "teachingLanguage"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://www.sciencespo.fr/psia/admissions/",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    },
    {
      "id": "sciencespo-international-security",
      "institution": "Sciences Po",
      "name": "Master in International Security",
      "country": "fr",
      "city": "Paris",
      "degree": "master",
      "directions": [
        "international-relations"
      ],
      "entryYear": null,
      "duration": {
        "min": 2,
        "max": 2
      },
      "tuition": null,
      "livingCost": null,
      "scholarship": null,
      "teachingLanguage": "en",
      "mode": null,
      "verification": "reviewed",
      "verificationScope": "identity-and-listed-fields",
      "checkedAt": "2026-11-16",
      "requirements": {
        "degree": null,
        "grade": null,
        "subject": null,
        "courses": null,
        "ielts": null,
        "otherTests": "manual",
        "institutionReview": true,
        "manualReview": true
      },
      "deadlines": [],
      "summary": {
        "zh-CN": "已收录官方硕士项目，点击详情查看已核实字段与申请依据。",
        "en": "Official master’s program. Open the details for verified fields and application sources."
      },
      "curriculum": null,
      "notes": {
        "zh-CN": "已核实官网项目身份及所列字段；未录入的申请条件、院校等值与材料要求仍须以官网为准。",
        "en": "Program identity and listed fields were checked on the official page. Unrecorded requirements, equivalence and application evidence still need official review."
      },
      "sources": [
        {
          "id": "program",
          "url": "https://www.sciencespo.fr/psia/academics/masters/master-international-security/",
          "fields": [
            "name",
            "duration",
            "teachingLanguage"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        },
        {
          "id": "admission",
          "url": "https://www.sciencespo.fr/psia/admissions/",
          "fields": [
            "admissionReference"
          ],
          "checkedAt": "2026-11-16",
          "language": "en",
          "access": "readable-official-page",
          "directHttpStatus": 200
        }
      ]
    }
  ],
  "countries": [
    {
      "id": "uk",
      "name": {
        "zh-CN": "英国",
        "en": "United Kingdom"
      },
      "region": "europe",
      "summary": {
        "zh-CN": "先核对课程与学校担保资格，再按政府说明准备资金及英语证明。",
        "en": "Check course and sponsor eligibility, then review official financial and English evidence requirements."
      },
      "source": "https://www.gov.uk/student-visa",
      "checkedAt": "2026-11-13"
    },
    {
      "id": "hk",
      "name": {
        "zh-CN": "中国香港",
        "en": "Hong Kong SAR, China"
      },
      "region": "asia",
      "summary": {
        "zh-CN": "非本地生需按适用类别核对入境许可、录取证明及资金材料。",
        "en": "Non-local students should check the applicable entry-permit route, admission evidence and funding documents."
      },
      "source": "https://www.immd.gov.hk/eng/services/visas/study.html",
      "checkedAt": "2026-11-13"
    },
    {
      "id": "au",
      "name": {
        "zh-CN": "澳大利亚",
        "en": "Australia"
      },
      "region": "oceania",
      "summary": {
        "zh-CN": "通过官方留学网站了解课程选择、学习地点及生活成本工具。",
        "en": "Use the official study portal to explore courses, study locations and living-cost resources."
      },
      "source": "https://www.studyaustralia.gov.au/en/plan-your-studies",
      "checkedAt": "2026-11-13"
    },
    {
      "id": "sg",
      "name": {
        "zh-CN": "新加坡",
        "en": "Singapore"
      },
      "region": "asia",
      "summary": {
        "zh-CN": "已收录南洋理工大学多个授课型硕士项目，涵盖工程、管理、传媒与设计；具体条件按项目核对。",
        "en": "Catalog entries include NTU coursework programs in engineering, management, media and design. Requirements are program-specific."
      },
      "source": "https://www.ntu.edu.sg/admissions/graduate/coursework",
      "checkedAt": "2026-11-16"
    },
    {
      "id": "us",
      "name": {
        "zh-CN": "美国",
        "en": "United States"
      },
      "region": "north-america",
      "summary": {
        "zh-CN": "已收录哥伦比亚大学专业研究学院多个硕士；学习形式、工作经验和国际生适用性需逐项确认。",
        "en": "Includes Columbia SPS master’s programs. Verify delivery format, work experience and international-student eligibility individually."
      },
      "source": "https://sps.columbia.edu/academics/masters",
      "checkedAt": "2026-11-16"
    },
    {
      "id": "ca",
      "name": {
        "zh-CN": "加拿大",
        "en": "Canada"
      },
      "region": "north-america",
      "summary": {
        "zh-CN": "已收录英属哥伦比亚大学授课型及研究型硕士；导师、研究计划与语言条件可能因项目不同。",
        "en": "Includes UBC taught and research master’s programs. Supervisors, research plans and language requirements vary."
      },
      "source": "https://www.grad.ubc.ca/prospective-students/graduate-degree-programs",
      "checkedAt": "2026-11-16"
    },
    {
      "id": "de",
      "name": {
        "zh-CN": "德国",
        "en": "Germany"
      },
      "region": "europe",
      "summary": {
        "zh-CN": "已收录慕尼黑工业大学多个硕士。授课语言、校区、资质审核与国际生学费须按项目核对。",
        "en": "Includes TUM master’s programs. Check teaching language, campus, aptitude assessment and international tuition by program."
      },
      "source": "https://www.tum.de/en/studies/degree-programs",
      "checkedAt": "2026-11-16"
    },
    {
      "id": "nl",
      "name": {
        "zh-CN": "荷兰",
        "en": "Netherlands"
      },
      "region": "europe",
      "summary": {
        "zh-CN": "已收录乌得勒支大学多个硕士方向；非欧盟学费、国际学历入口和英语标准分别核对。",
        "en": "Includes Utrecht master’s tracks. Review non-EU tuition, international-qualification routes and English standards separately."
      },
      "source": "https://www.uu.nl/en/masters/masters-programmes",
      "checkedAt": "2026-11-16"
    },
    {
      "id": "fr",
      "name": {
        "zh-CN": "法国",
        "en": "France"
      },
      "region": "europe",
      "summary": {
        "zh-CN": "已收录巴黎政治学院国际事务方向硕士。已核对的三个项目为两年制英语项目，招生条件仍需核对。",
        "en": "Includes three Sciences Po international-affairs programs with verified two-year English delivery; admission conditions require further review."
      },
      "source": "https://www.sciencespo.fr/psia/academics/masters/",
      "checkedAt": "2026-11-16"
    }
  ],
  "taxonomy": [
    {
      "id": "computing",
      "directions": [
        "computer-science",
        "ai",
        "data-science",
        "information-systems",
        "software-engineering",
        "cybersecurity",
        "hci"
      ]
    },
    {
      "id": "business",
      "directions": [
        "management",
        "finance",
        "marketing",
        "business-analytics",
        "digital-innovation",
        "economics"
      ]
    },
    {
      "id": "engineering",
      "directions": [
        "engineering",
        "civil-engineering",
        "electrical-engineering",
        "mechanical-engineering",
        "computer-engineering"
      ]
    },
    {
      "id": "media",
      "directions": [
        "media-communication",
        "film-media"
      ]
    },
    {
      "id": "arts",
      "directions": [
        "design",
        "fine-art"
      ]
    },
    {
      "id": "social",
      "directions": [
        "social-sciences",
        "sociology",
        "international-relations",
        "public-policy"
      ]
    },
    {
      "id": "science",
      "directions": [
        "biological-sciences",
        "physical-sciences",
        "environmental-science"
      ]
    }
  ]
};
