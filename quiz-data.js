/* Cognify Snapshot — quiz content (15 questions) and result copy, in English and Korean.
 * Each question has exactly one option per dimension, in a varied order,
 * so no dimension is favoured by position. All copy is original.
 *
 * Structure: window.COGNIFY_CONTENT = { en: {...}, ko: {...} }
 * Each language bundle has the same shape: questions, archetypes, copy, ui.
 * `ui` holds the fixed interface strings (with {placeholders}); `copy` holds
 * the product/legal copy. Nothing here is fetched — it is all local data.
 */
window.COGNIFY_CONTENT = {
  en: {
    questions: [
      {
        id: 'q01',
        prompt: 'A new project lands on your desk: a one-page brief, a vague goal, and a deadline two and a half weeks out. Your first move is to…',
        options: [
          { dim: 'structured', text: 'Break the brief into tasks, owners, and a dated plan before anything else.' },
          { dim: 'analytical', text: 'Dig into what actually drives the outcome — the numbers, the constraints, the real bottleneck.' },
          { dim: 'adaptive', text: 'Start a rough version today and let the brief sharpen as you go.' },
          { dim: 'creative', text: 'Sketch three completely different ways this could be done, including one nobody asked for.' }
        ]
      },
      {
        id: 'q02',
        prompt: 'You are handed a 4,000-row spreadsheet with no documentation and asked to "find something useful". You…',
        options: [
          { dim: 'analytical', text: 'Sort and filter for the outliers first — the strange rows are where the story is.' },
          { dim: 'creative', text: 'Imagine what a great finding from this data would look like, then go hunting for it.' },
          { dim: 'adaptive', text: 'Scroll around until something catches your eye, then follow that thread.' },
          { dim: 'structured', text: 'Write down the questions you need answered before touching a single row.' }
        ]
      },
      {
        id: 'q03',
        prompt: 'Halfway through a task, a message arrives that changes the priority. You…',
        options: [
          { dim: 'adaptive', text: 'Switch immediately — the new request is the real world now.' },
          { dim: 'analytical', text: 'Check whether the change genuinely matters before you move anything.' },
          { dim: 'structured', text: 'Finish the current step, then re-plan the rest of the day around it.' },
          { dim: 'creative', text: 'Use the interruption as material — it might make the original idea better.' }
        ]
      },
      {
        id: 'q04',
        prompt: 'You have to learn a new tool by Friday. Your way in is…',
        options: [
          { dim: 'structured', text: 'Read the documentation from the start, in order, and take notes.' },
          { dim: 'creative', text: 'Look for what this tool makes possible that nothing else does, and build that.' },
          { dim: 'analytical', text: 'Rebuild a small, real thing from scratch to see how the pieces actually work.' },
          { dim: 'adaptive', text: 'Watch someone use it, copy the interesting parts, and fix the rest as it breaks.' }
        ]
      },
      {
        id: 'q05',
        prompt: 'Two colleagues disagree in a meeting and the room turns to you. You…',
        options: [
          { dim: 'analytical', text: 'Separate claims from evidence and say which parts can actually be checked.' },
          { dim: 'structured', text: 'Propose a decision rule, a deadline, and who decides — then move on.' },
          { dim: 'creative', text: 'Reframe the problem so both of them turn out to be partly right.' },
          { dim: 'adaptive', text: 'Suggest each side tries their version for a week and you keep what works.' }
        ]
      },
      {
        id: 'q06',
        prompt: 'Your calendar is overfull and something has to give. You cut…',
        options: [
          { dim: 'structured', text: 'Nothing yet — first you protect two deep blocks and defend them like meetings.' },
          { dim: 'analytical', text: 'The meetings that produce no decisions, measured by what they actually output.' },
          { dim: 'adaptive', text: 'The fixed plan itself — you keep the time loose and decide day by day.' },
          { dim: 'creative', text: 'The separation: you merge three meetings into one working session.' }
        ]
      },
      {
        id: 'q07',
        prompt: 'Your best idea in the last month arrived while you were…',
        options: [
          { dim: 'creative', text: 'Walking, showering, or halfway into something unrelated.' },
          { dim: 'structured', text: 'Reviewing notes or a plan you had already written down.' },
          { dim: 'adaptive', text: 'Juggling three things at once and dropping none of them.' },
          { dim: 'analytical', text: 'Staring at a chart, a result, or a number that did not add up.' }
        ]
      },
      {
        id: 'q08',
        prompt: 'A plan you were confident in is failing at the halfway mark. You…',
        options: [
          { dim: 'analytical', text: 'Find the assumption that broke, and repair only that.' },
          { dim: 'adaptive', text: 'Keep the goal, throw out the plan, and improvise the rest.' },
          { dim: 'creative', text: 'Treat the wreckage as raw material for a different direction.' },
          { dim: 'structured', text: 'Re-baseline the timeline, re-commit, and hold the new dates.' }
        ]
      },
      {
        id: 'q09',
        prompt: 'What keeps you in deep focus longest?',
        options: [
          { dim: 'structured', text: 'A clear sequence of next steps — no deciding, just doing.' },
          { dim: 'analytical', text: 'A hard problem that resists until the moment it cracks.' },
          { dim: 'adaptive', text: 'Several small things moving at once, each with a quick result.' },
          { dim: 'creative', text: 'A blank page where the shape is still completely open.' }
        ]
      },
      {
        id: 'q10',
        prompt: 'You are buying something expensive online. Before you pay, you…',
        options: [
          { dim: 'analytical', text: 'Build a comparison of specs and total cost, and check the weakest spec.' },
          { dim: 'adaptive', text: 'Read two reviews, trust your read of them, and buy.' },
          { dim: 'structured', text: 'Confirm the return window, warranty, and delivery date before anything else.' },
          { dim: 'creative', text: 'Choose the one that makes the thing you want to build feel possible.' }
        ]
      },
      {
        id: 'q11',
        prompt: 'You have to explain your work to someone outside your field. You start with…',
        options: [
          { dim: 'creative', text: 'An analogy or a small story they already recognise.' },
          { dim: 'structured', text: 'The steps in order, from what it does to how it is used.' },
          { dim: 'analytical', text: 'The numbers, what they mean, and how you know they are right.' },
          { dim: 'adaptive', text: 'A live demo — you answer whatever they ask as it happens.' }
        ]
      },
      {
        id: 'q12',
        prompt: 'Three tasks, one afternoon, all marked urgent. You…',
        options: [
          { dim: 'analytical', text: 'Estimate impact against effort and take the best ratio.' },
          { dim: 'adaptive', text: 'Do the fastest one first to clear space and buy momentum.' },
          { dim: 'structured', text: 'Book 45 minutes on the most important one and accept the others slip.' },
          { dim: 'creative', text: 'Find a single deliverable that answers two of them at once.' }
        ]
      },
      {
        id: 'q13',
        prompt: 'The same mistake keeps happening in a process you own. You…',
        options: [
          { dim: 'analytical', text: 'Trace it to the root cause before changing anything.' },
          { dim: 'structured', text: 'Add a checkpoint to the process so it cannot pass unnoticed again.' },
          { dim: 'adaptive', text: 'Accept it will keep happening and build a ten-minute fix that runs every time.' },
          { dim: 'creative', text: 'Redesign the routine so the mistake has nowhere to live.' }
        ]
      },
      {
        id: 'q14',
        prompt: 'A weekend with nothing scheduled. By Sunday evening you feel best if you…',
        options: [
          { dim: 'structured', text: 'Worked through a short list of small things you had been putting off.' },
          { dim: 'adaptive', text: 'Followed the day where it went and ended up somewhere unexpected.' },
          { dim: 'analytical', text: 'Went deep on one curiosity until you understood it properly.' },
          { dim: 'creative', text: 'Made something with your hands that did not exist on Friday.' }
        ]
      },
      {
        id: 'q15',
        prompt: 'How do you know you are right?',
        options: [
          { dim: 'analytical', text: 'I can show the evidence, and I know where it is weak.' },
          { dim: 'creative', text: 'It fits a pattern I have seen before, and it makes the next thing visible.' },
          { dim: 'structured', text: 'It survived every check against the criteria I set in advance.' },
          { dim: 'adaptive', text: 'It still holds when the situation changes under it.' }
        ]
      }
    ],

    archetypes: {
      architect: {
        name: 'The Architect',
        short: 'Structured analyst',
        tagline: 'You build the map before you take the steps.',
        summary: 'You meet ambiguity by turning it into structure: requirements, sequence, and checks you can actually verify. Your thinking is at its best when a vague goal has to become a plan other people can follow.',
        radarNote: 'High structure, high analysis, lower improvisation.',
        works: [
          'Turning a messy brief into a plan with owners, dates, and dependencies.',
          'Catching the flaw in a plan before it costs anything to fix.',
          'Work that rewards patience: research, systems, quality, architecture.'
        ],
        watch: [
          'Planning can run longer than the work it is meant to protect.',
          'Open-ended, no-criteria situations feel slower and more expensive than they are.',
          'Being right early can make you the least popular voice in a fast room.'
        ],
        tryThis: 'Set a hard stop for planning — 25 minutes — and start the smallest real version before the plan is finished.',
        reportHook: 'Your full playbook covers the planning trap, your verification ladder, and a 30-day structure-first routine.'
      },
      signal_hunter: {
        name: 'The Signal Hunter',
        short: 'Analytical scanner',
        tagline: 'You find the one detail that changes the whole picture.',
        summary: 'You scan fast and test as you go, cutting noise until the decisive detail shows up. In changing conditions you are usually the first person in the room to know which fact actually matters.',
        radarNote: 'High analysis with high adaptability; low patience for ceremony.',
        works: [
          'Fast triage: incidents, launches, markets, anything with a moving target.',
          'Reading a room or a dataset for the one thing everyone else skipped.',
          'Short, high-leverage bursts of work with a visible result.'
        ],
        watch: [
          'A quick read can close a question that deserved one more hour.',
          'Long-form depth is easy to postpone and hard to rebuild later.',
          'Switching tracks can leave a trail of almost-finished threads.'
        ],
        tryThis: 'Before you move on from a task, write the one line that says what you learned — three minutes, no more.',
        reportHook: 'Your full playbook covers the triage loop, when to slow down, and a 30-day depth-without-drag routine.'
      },
      cartographer: {
        name: 'The Cartographer',
        short: 'Creative organiser',
        tagline: 'You turn scattered ideas into something people can walk through.',
        summary: 'You collect loose pieces — images, fragments, half-ideas — and build the framework that lets other people move through them. Yours is the rare combination of imagination and structure that turns inspiration into something repeatable.',
        radarNote: 'High creativity held together by high structure.',
        works: [
          'Making sense of a pile of ideas and giving it a shape people can use.',
          'Designing the system behind creative output: templates, kits, plays.',
          'Explaining something new by building the frame it lives in.'
        ],
        watch: [
          'The framework can become more finished than the work it holds.',
          'Editing while generating kills the thing you were generating.',
          'Ideas pile up faster than they ship — the shelf always looks better than the calendar.'
        ],
        tryThis: 'Publish one rough piece this week with a fixed 60-minute timer, and keep the framework at version 0.5.',
        reportHook: 'Your full playbook covers generate-then-shape rhythm, the shipping rule, and a 30-day build-and-release routine.'
      },
      explorer: {
        name: 'The Explorer',
        short: 'Creative improviser',
        tagline: 'You think best at the edge of the map.',
        summary: 'You learn by trying, and you get bored exactly where most plans begin. Give you a blank map and a constraint and you will find a route nobody drew — usually faster than the people still arguing about the route.',
        radarNote: 'High creativity with high adaptability; low appetite for fixed process.',
        works: [
          'First versions, prototypes, and anything that needs momentum more than polish.',
          'Situations where the brief changes and the plan is already obsolete.',
          'Making something from what is actually available.'
        ],
        watch: [
          'Starting is easy; finishing needs a structure you do not naturally reach for.',
          'Documentation and handover become the bottleneck you personally never feel.',
          'Excitement can be mistaken for a plan when the work gets long.'
        ],
        tryThis: 'Pick one unfinished thing and give it a public deadline 7 days out — not a plan, a date.',
        reportHook: 'Your full playbook covers the finishing protocol, the 72-hour rule, and a 30-day momentum-to-completion routine.'
      }
    },

    copy: {
      disclaimer: 'For self-reflection and entertainment purposes only. This is not a standardized, clinical, or diagnostic IQ test.',
      upsellHeadline: 'Unlock the full personalized strength & focus breakdown',
      upsellBody: 'Get your quick cognitive style snapshot in 3 minutes — unlock the full personalized strength & focus breakdown ($4.99).',
      price: '$4.99',
      includes: [
        'Your archetype playbook — 12 pages, built around your result',
        'Strength detail, friction points, and what to do about them',
        'A focus protocol for your thinking style (90-minute block design)',
        'A decision playbook for pressure and ambiguity',
        '30-day focus routine worksheet (printable)',
        'The other three playbooks too — 12 pages each',
        'Instant PDF download · works on any device'
      ]
    },

    ui: {
      skip: 'Skip to content',
      chip: '15 questions · ~3 min',
      langGroup: 'Language',
      docTitle: 'Cognify Snapshot — A 3-minute cognitive style test',
      metaDescription: '15 quick questions, about 3 minutes, and a visual snapshot of your cognitive style. For self-reflection and entertainment only — not a clinical or diagnostic test.',
      ogTitle: 'Cognify Snapshot — A 3-minute cognitive style test',
      ogDescription: '15 questions, about 3 minutes, and a visual snapshot of your cognitive style. Free, no sign-up. For self-reflection and entertainment only.',

      eyebrowIntro: 'Cognitive style test',
      heroTitle: 'See how your mind<br class="br-desk" /> actually works.',
      heroLede: 'See your free result first. Upgrade to the full report only if you want more.',
      startCta: 'Start the free test',
      ctaNote: 'No sign-up · Nothing to install',
      factQ: 'questions',
      factMin: 'minutes',
      factArch: 'archetypes',
      factFree: 'free snapshot',
      archStripLabel: 'The four archetypes',
      archName1: 'The Architect',
      archName2: 'The Signal Hunter',
      archName3: 'The Cartographer',
      archName4: 'The Explorer',
      arch1short: 'Structured · analytical',
      arch2short: 'Analytical · adaptive',
      arch3short: 'Creative · structured',
      arch4short: 'Creative · adaptive',
      noteMeasureH: 'What it measures',
      noteMeasureP: 'Your self-reported thinking habits across four everyday dimensions: analytical, creative, structured, and adaptive.',
      noteNotH: 'What it does not do',
      noteNotP: 'It does not measure intelligence, and it makes no medical or clinical claim. It is a mirror, not a verdict.',

      progressLabel: 'Question {n} of {total}',
      backBtn: '← Back',
      quizHint: 'Pick the answer that sounds most like you',

      resultEyebrow: 'Your snapshot',
      youAre: 'You are ',
      resultDocTitle: 'You are {name} — Cognify Snapshot',
      mapH: 'Your style map',
      sitH: 'Where you sit',
      axisAnalytical: 'Analytical',
      axisIntuitive: 'Intuitive',
      axisStructured: 'Structured',
      axisAdaptive: 'Adaptive',
      strongest: 'Strongest',
      second: 'Close second',
      worksH: 'Where your style works best',
      watchH: 'What to watch for',
      tryEyebrow: 'Try this week',
      radarAria: 'Style map: {items}',
      radarItem: '{label} {pct} percent',
      axisCaption: '{left} {lpct} · {right} {rpct} — {lean} {side} lean',
      axisBalanced: '{left} {lpct} · {right} {rpct} — balanced',
      leanSideAnalytical: 'analytical',
      leanSideIntuitive: 'intuitive',
      leanSideStructured: 'structured',
      leanSideAdaptive: 'adaptive',
      leanStrong: 'strong',
      leanClear: 'clear',
      leanSlight: 'slight',

      upsellPill: 'Full report · <span id="upsell-price">{price}</span> one-time',
      upsellH: 'Unlock the full personalized strength &amp; focus breakdown',
      upsellLede: 'Your 12-page playbook for this style: strengths, friction points, a 90-minute focus protocol, a decision playbook and a 30-day routine — one-time $4.99.',
      upsellWhatH: 'Three things the full report helps you do',
      what1: 'The reading order for each dimension&rsquo;s result',
      what2: 'A format for organizing your strengths and growth points',
      what3: 'A next-step action checklist to try this week',
      upsellNote: 'A self-check tool for reference only — it does not replace medical or psychological diagnosis.',
      priceNote: 'one-time · instant PDF download',
      unlockBtn: 'Unlock the full report',
      sampleLink: 'See a sample page (PDF)',
      microcopy: 'Secure checkout via Gumroad · No subscription',

      shareBtn: 'Copy my result',
      restartBtn: 'Retake the test',
      toastCopied: 'Copied to clipboard',
      toastCopyFail: 'Copy failed — select the text manually',
      toastAnswerAll: 'Please answer all {n} questions.',
      shareText: 'My Cognify Snapshot: {name} — {tagline}\nAnalytical {ap}% · Creative {cp}% · Structured {sp}% · Adaptive {adp}%\nFree, 3-minute cognitive style snapshot (for self-reflection & entertainment).',

      methodSummary: 'How this score works (and its limits)',
      methodP1: 'Each of the 15 questions offers one answer per dimension: analytical, creative, structured, and adaptive. Your score for a dimension is simply how many times you chose it, shown as a share of 15. Two axes compare analytical against intuitive (creative) processing, and structured against adaptive working style; the quadrant you land in selects one of four archetypes. Ties resolve to the analytical and structured side.',
      methodP2: 'This is a self-report reflection tool, not a psychometric instrument. It has no population norms, no validation study, and no clinical meaning. Results describe patterns in the answers you gave today, not your ability, potential, or any diagnosis. For self-reflection and entertainment purposes only.',

      checkoutBack: '← Back to my result',
      orderEyebrow: 'Order summary',
      coTitle: 'Cognify Full Report Kit',
      coSub: 'Built around your result: {arch}',
      coRow1: 'Your archetype playbook',
      coPdf: '12-page PDF',
      coRow2: 'The other three playbooks',
      coRow2val: '12 pages each, same edition',
      coRow3: '30-day focus routine worksheet',
      coRow3val: 'Printable PDF',
      coRow4: 'Format',
      coRow4val: 'Instant digital download (ZIP, PDF)',
      coRow5: 'Updates',
      coRow5val: 'Free revisions of this edition',
      coRow6: 'Billing',
      coRow6val: 'One-time, no subscription',
      coTotal: 'Total',
      coContinue: 'View full report — $4.99',
      coMicro: 'You will finish payment on Gumroad. Nothing is charged on this page.',
      calloutH: 'Before you buy — please read',
      calloutP1: 'This report is a self-reflection and entertainment product. It is not a standardized, clinical, or diagnostic IQ test, and it does not measure intelligence, predict performance, income, or success. It describes the answer patterns you gave in this session and offers practical exercises to try. If you are looking for an assessment for a medical, educational, or hiring decision, please use a qualified professional instead.',
      calloutP2: 'Digital product: because the files are delivered instantly, refunds are handled under Gumroad\'s standard policy for digital goods. If a file will not open, contact support and it will be replaced.',

      footerCopy: '© 2026 Solokit Lab — More free tools & kits',
      footerLegal: 'Self-reflection &amp; entertainment only',
      footerLocal: 'Runs 100% in your browser · no data collected',
      footerSample: 'Sample report',
      footerSaju: 'Saju Insight — free Four Pillars chart',
      ariaFooterX: 'Solokit Lab on X — @solokitlab (opens in a new tab)',
      ariaFooterThreads: 'Solokit Lab on Threads — @solokit.lab (opens in a new tab)',
      crossEyebrow: 'More from Solokit Lab',
      crossTitle: 'Free 1-tab daily sheet · 4-Tracker Bundle',
      crossLede: 'Run your own work too? The free Solopreneur Today 1-tab sheet ($0) and the Solopreneur Operations 4-Tracker Bundle ($49, regular $79) live in the same shop.',
      crossLite: 'Get the free sheet ($0) →',
      crossBundle: 'Get the 4-Tracker Bundle ($49) →',
      crossLadder: 'See the 3-step ladder →',
      crossSaju: 'Try Saju Insight — free Four Pillars chart →',

      dims: { analytical: 'Analytical', creative: 'Creative', structured: 'Structured', adaptive: 'Adaptive' },
      archNames: {
        architect: 'The Architect',
        signal_hunter: 'The Signal Hunter',
        cartographer: 'The Cartographer',
        explorer: 'The Explorer'
      }
    }
  },

  ko: {
    questions: [
      {
        id: 'q01',
        prompt: '새 프로젝트가 책상 위에 떨어졌습니다. 한 장짜리 브리프, 모호한 목표, 마감은 2주 반 뒤. 가장 먼저 하는 일은…',
        options: [
          { dim: 'structured', text: '브리프를 작업·담당자·날짜가 붙은 계획으로 쪼갠다.' },
          { dim: 'analytical', text: '결과를 실제로 움직이는 것부터 파고든다 — 숫자, 제약, 진짜 병목.' },
          { dim: 'adaptive', text: '일단 대충이라도 오늘 시작하고, 브리프는 하면서 다듬는다.' },
          { dim: 'creative', text: '완전히 다른 세 가지 방식을 스케치한다. 아무도 요청하지 않은 하나까지.' }
        ]
      },
      {
        id: 'q02',
        prompt: '문서 하나 없는 4,000행짜리 스프레드시트를 받고 "쓸 만한 걸 찾아보라"는 말을 들었습니다. 나는…',
        options: [
          { dim: 'analytical', text: '먼저 이상값부터 정렬하고 걸러낸다 — 이상한 행에 이야기가 있다.' },
          { dim: 'creative', text: '이 데이터에서 좋은 발견이란 어떤 모습일지 그려보고, 그것을 찾으러 간다.' },
          { dim: 'adaptive', text: '일단 이리저리 넘겨보다 눈에 걸리는 것 하나를 붙잡고 따라간다.' },
          { dim: 'structured', text: '행 하나 만지기 전에, 답을 얻어야 할 질문부터 적는다.' }
        ]
      },
      {
        id: 'q03',
        prompt: '일을 절반쯤 하던 중 우선순위를 바꾸는 메시지가 왔습니다. 나는…',
        options: [
          { dim: 'adaptive', text: '바로 바꾼다 — 새 요청이 지금의 현실이다.' },
          { dim: 'analytical', text: '움직이기 전에, 그 변경이 정말 중요한지 먼저 확인한다.' },
          { dim: 'structured', text: '지금 단계를 마치고, 남은 하루를 새로 계획한다.' },
          { dim: 'creative', text: '방해를 재료로 쓴다 — 오히려 원래 아이디어가 나아질 수 있다.' }
        ]
      },
      {
        id: 'q04',
        prompt: '금요일까지 새 도구를 익혀야 합니다. 나의 진입 방식은…',
        options: [
          { dim: 'structured', text: '문서를 처음부터 순서대로 읽고 필기한다.' },
          { dim: 'creative', text: '이 도구만 할 수 있는 일을 찾아서, 그것부터 만들어 본다.' },
          { dim: 'analytical', text: '작지만 실제로 쓰이는 것을 처음부터 다시 만들어 보며 구조를 파악한다.' },
          { dim: 'adaptive', text: '남이 쓰는 걸 보고, 재미있는 부분을 따라 하고, 나머지는 깨지면서 고친다.' }
        ]
      },
      {
        id: 'q05',
        prompt: '회의에서 동료 둘이 부딪히고, 모두가 나를 봅니다. 나는…',
        options: [
          { dim: 'analytical', text: '주장과 근거를 분리하고, 실제로 확인 가능한 부분이 어디인지 말한다.' },
          { dim: 'structured', text: '결정 규칙과 기한, 결정권자를 제안하고 넘어간다.' },
          { dim: 'creative', text: '문제를 다르게 정의해서, 둘 다 부분적으로 맞게 만든다.' },
          { dim: 'adaptive', text: '양쪽이 일주일씩 자기 방식대로 해보고 남는 것을 쓰자고 한다.' }
        ]
      },
      {
        id: 'q06',
        prompt: '일정이 꽉 차서 무언가를 포기해야 합니다. 나는…',
        options: [
          { dim: 'structured', text: '아직 아무것도 자르지 않는다 — 먼저 몰입 블록 두 개를 확보하고 회의처럼 지킨다.' },
          { dim: 'analytical', text: '결정을 만들어내지 못하는 회의부터 자른다. 실제 산출물로 판단한다.' },
          { dim: 'adaptive', text: '고정된 계획 자체를 자른다 — 시간을 비워두고 그날그날 정한다.' },
          { dim: 'creative', text: '구분을 자른다 — 회의 세 개를 하나의 작업 세션으로 합친다.' }
        ]
      },
      {
        id: 'q07',
        prompt: '지난 한 달 최고의 아이디어는 이럴 때 떠올랐습니다…',
        options: [
          { dim: 'creative', text: '걷거나, 샤워하거나, 다른 일을 하던 중간쯤에.' },
          { dim: 'structured', text: '이미 적어둔 노트나 계획을 다시 훑어보던 때.' },
          { dim: 'adaptive', text: '세 가지를 동시에 굴리면서 하나도 놓치지 않던 때.' },
          { dim: 'analytical', text: '차트나 결과, 또는 숫자가 맞지 않는 지점을 들여다보던 때.' }
        ]
      },
      {
        id: 'q08',
        prompt: '확신했던 계획이 중간에서 무너지고 있습니다. 나는…',
        options: [
          { dim: 'analytical', text: '깨진 가정을 찾아내고, 그것만 고친다.' },
          { dim: 'adaptive', text: '목표는 두고 계획은 버린 채, 남은 부분을 즉흥으로 메운다.' },
          { dim: 'creative', text: '잔해를 다른 방향의 재료로 쓴다.' },
          { dim: 'structured', text: '일정을 다시 세우고, 다시 약속하고, 새 날짜를 지킨다.' }
        ]
      },
      {
        id: 'q09',
        prompt: '무엇이 나를 가장 오래 몰입하게 하나요?',
        options: [
          { dim: 'structured', text: '다음 단계가 명확한 순서 — 고민 없이 그냥 하면 되는 것.' },
          { dim: 'analytical', text: '끝까지 버티다가 마침내 풀리는 어려운 문제.' },
          { dim: 'adaptive', text: '작은 일 여러 개가 동시에 움직이고, 각각 빠른 결과가 나오는 상황.' },
          { dim: 'creative', text: '형태가 아직 완전히 열려 있는 빈 페이지.' }
        ]
      },
      {
        id: 'q10',
        prompt: '비싼 물건을 온라인에서 삽니다. 결제 전에 나는…',
        options: [
          { dim: 'analytical', text: '스펙과 총비용 비교표를 만들고, 가장 약한 스펙을 확인한다.' },
          { dim: 'adaptive', text: '후기 두 개를 읽고, 그 느낌을 믿고 산다.' },
          { dim: 'structured', text: '무엇보다 반품 기한·보증·배송일부터 확인한다.' },
          { dim: 'creative', text: '내가 만들고 싶은 것을 실현 가능하게 해줄 쪽을 고른다.' }
        ]
      },
      {
        id: 'q11',
        prompt: '전문 분야 밖의 사람에게 내 일을 설명해야 합니다. 나는 이렇게 시작한다…',
        options: [
          { dim: 'creative', text: '상대가 이미 아는 비유나 짧은 이야기.' },
          { dim: 'structured', text: '무엇을 하는지부터 어떻게 쓰는지까지, 순서대로 단계.' },
          { dim: 'analytical', text: '숫자, 그 숫자의 의미, 그리고 그것이 맞다는 걸 어떻게 아는지.' },
          { dim: 'adaptive', text: '바로 시연 — 그 자리에서 나오는 질문에 답한다.' }
        ]
      },
      {
        id: 'q12',
        prompt: '오후 하나, 일 세 개, 전부 긴급 표시. 나는…',
        options: [
          { dim: 'analytical', text: '임팩트 대비 노력을 따져 가장 효율이 좋은 것부터 한다.' },
          { dim: 'adaptive', text: '가장 빨리 끝나는 것부터 해서 자리를 비우고 탄력을 만든다.' },
          { dim: 'structured', text: '가장 중요한 일에 45분을 잡고, 나머지가 밀리는 것을 받아들인다.' },
          { dim: 'creative', text: '두 개를 한 번에 해결하는 결과물 하나를 찾는다.' }
        ]
      },
      {
        id: 'q13',
        prompt: '내가 맡은 프로세스에서 같은 실수가 반복됩니다. 나는…',
        options: [
          { dim: 'analytical', text: '무엇이든 바꾸기 전에 근본 원인까지 추적한다.' },
          { dim: 'structured', text: '프로세스에 체크포인트를 넣어 다시는 그냥 지나갈 수 없게 만든다.' },
          { dim: 'adaptive', text: '계속 일어날 일로 받아들이고, 매번 10분이면 되는 수습을 만든다.' },
          { dim: 'creative', text: '루틴 자체를 다시 설계해서, 그 실수가 끼어들 자리를 없앤다.' }
        ]
      },
      {
        id: 'q14',
        prompt: '아무 일정도 없는 주말. 일요일 저녁에 가장 좋은 기분은…',
        options: [
          { dim: 'structured', text: '미뤄둔 작은 일들을 짧은 목록으로 하나씩 처리했을 때.' },
          { dim: 'adaptive', text: '하루가 이끄는 대로 따라가다 예상 못 한 곳에 도착했을 때.' },
          { dim: 'analytical', text: '한 가지 궁금증을 제대로 이해할 때까지 파고들었을 때.' },
          { dim: 'creative', text: '금요일에는 없던 것을 손으로 하나 만들었을 때.' }
        ]
      },
      {
        id: 'q15',
        prompt: '내가 맞다는 걸 어떻게 아나요?',
        options: [
          { dim: 'analytical', text: '근거를 보여줄 수 있고, 어디가 약한지도 안다.' },
          { dim: 'creative', text: '전에 본 패턴과 맞고, 다음 것이 보이게 만든다.' },
          { dim: 'structured', text: '미리 정해둔 기준에 대한 모든 점검을 통과했다.' },
          { dim: 'adaptive', text: '상황이 바뀌어도 여전히 성립한다.' }
        ]
      }
    ],

    archetypes: {
      architect: {
        name: '설계자형',
        short: '구조적 분석',
        tagline: '걸음을 내딛기 전에 지도를 그립니다.',
        summary: '모호함을 만나면 구조로 바꿉니다. 요구사항, 순서, 그리고 실제로 검증할 수 있는 점검 항목까지. 모호한 목표를 다른 사람도 따라 할 수 있는 계획으로 바꿔야 할 때 가장 잘 작동합니다.',
        radarNote: '구조 높음, 분석 높음, 즉흥성 낮음.',
        works: [
          '엉망인 브리프를 담당자·날짜·의존관계가 붙은 계획으로 바꾸는 일.',
          '고치는 데 비용이 들기 전에 계획의 결함을 잡아내는 일.',
          '인내를 보상하는 작업: 리서치, 시스템, 품질, 아키텍처.'
        ],
        watch: [
          '계획이, 그 계획이 지키려는 실제 작업보다 오래 걸릴 수 있습니다.',
          '기준도 끝도 없는 상황은 실제보다 더 느리고 비싸게 느껴집니다.',
          '일찍 맞는 사람은 빠른 회의실에서 가장 인기 없는 목소리가 되기 쉽습니다.'
        ],
        tryThis: '계획에 25분이라는 단단한 마감을 두고, 계획이 끝나기 전에 가장 작은 실제 버전을 시작해 보세요.',
        reportHook: '풀 플레이북에는 계획 함정, 나만의 검증 사다리, 30일 구조 우선 루틴이 담겨 있습니다.'
      },
      signal_hunter: {
        name: '신호 탐지형',
        short: '분석적 탐색',
        tagline: '전체 그림을 바꾸는 단 하나의 디테일을 찾습니다.',
        summary: '빠르게 훑고 그 자리에서 시험하며, 결정적인 디테일이 드러날 때까지 잡음을 걷어냅니다. 상황이 계속 바뀌는 자리에서는 대개 방 안에서 가장 먼저 어떤 사실이 중요한지 아는 사람입니다.',
        radarNote: '분석 높음 + 적응 높음, 형식은 참기 어려움.',
        works: [
          '빠른 분류와 판단: 장애, 출시, 시장 — 목표가 계속 움직이는 모든 것.',
          '회의실이나 데이터에서 남들이 지나친 하나를 읽어내는 일.',
          '결과가 눈에 보이는, 짧고 집중력 높은 작업.'
        ],
        watch: [
          '빠른 판단이 한 시간만 더 들였어야 할 질문을 닫아버릴 수 있습니다.',
          '긴 호흡의 깊이는 미루기 쉽고, 나중에 되살리기는 어렵습니다.',
          '트랙을 자주 바꾸면 거의 끝난 실타래가 뒤에 남습니다.'
        ],
        tryThis: '한 작업을 넘기기 전에 "무엇을 배웠는지" 한 줄로 적어 보세요. 3분이면 충분합니다.',
        reportHook: '풀 플레이북에는 분류 루프, 언제 속도를 줄일지, 30일 깊이를 지키는 루틴이 담겨 있습니다.'
      },
      cartographer: {
        name: '지도 제작형',
        short: '창의적 구조',
        tagline: '흩어진 아이디어를 누구나 걸어볼 수 있는 길로 만듭니다.',
        summary: '흩어진 조각 — 이미지, 단편, 반쯤 된 생각 — 을 모아, 다른 사람이 걸어 들어갈 수 있는 틀을 만듭니다. 영감을 반복 가능한 것으로 바꾸는, 상상력과 구조의 드문 조합입니다.',
        radarNote: '높은 창의성을 높은 구조가 붙잡고 있음.',
        works: [
          '아이디어 더미를 이해 가능한 모양으로 만들어 사람들이 쓸 수 있게 하는 일.',
          '창작물 뒤의 시스템을 설계하는 일: 템플릿, 키트, 플레이.',
          '새로운 것을 그 틀을 세워 설명하는 일.'
        ],
        watch: [
          '틀이 그 틀이 담은 작업보다 더 완성돼 보일 수 있습니다.',
          '만들면서 동시에 다듬으면, 만들고 있던 것이 죽습니다.',
          '아이디어는 출시보다 빨리 쌓입니다 — 선반이 늘 달력보다 좋아 보입니다.'
        ],
        tryThis: '이번 주에 60분 타이머를 고정해 거친 결과물 하나를 공개하고, 프레임은 0.5 버전으로 두세요.',
        reportHook: '풀 플레이북에는 만들고-다듬는 리듬, 출시 규칙, 30일 제작·발표 루틴이 담겨 있습니다.'
      },
      explorer: {
        name: '탐험가형',
        short: '창의적 적응',
        tagline: '지도의 끝에서 가장 잘 생각합니다.',
        summary: '해보면서 배우고, 대부분의 계획이 시작되는 지점에서 정확히 지루해합니다. 빈 지도와 제약 하나를 주면 아무도 그리지 않은 경로를 찾아냅니다. 보통은 그 경로를 두고 아직 논쟁하는 사람들보다 빠르게.',
        radarNote: '높은 창의성 + 높은 적응력, 고정된 프로세스는 싫음.',
        works: [
          '첫 버전, 프로토타입, 완성보다 탄력이 필요한 모든 것.',
          '브리프가 바뀌어 계획이 이미 구식이 된 상황.',
          '실제로 있는 것만으로 무언가를 만드는 일.'
        ],
        watch: [
          '시작은 쉽습니다. 끝내려면 스스로 잘 찾지 않는 구조가 필요합니다.',
          '문서화와 인수인계는 본인은 절대 느끼지 못하는 병목이 됩니다.',
          '일이 길어지면 흥분을 계획으로 착각할 수 있습니다.'
        ],
        tryThis: '끝나지 않은 것 하나를 골라 7일 뒤 공개 마감을 걸어 보세요. 계획이 아니라 날짜입니다.',
        reportHook: '풀 플레이북에는 마무리 프로토콜, 72시간 규칙, 30일 탄력→완성 루틴이 담겨 있습니다.'
      }
    },

    copy: {
      disclaimer: '자가 성찰과 오락 목적으로만 제공됩니다. 표준화된 임상·진단용 IQ 테스트가 아닙니다. 모든 계산은 브라우저 안에서만 이뤄지며, 어떤 개인정보도 수집하거나 전송하지 않습니다.',
      upsellHeadline: '강점과 집중력, 나에게 맞춘 풀 분석 열기',
      upsellBody: '3분이면 나의 인지 스타일 스냅샷을 볼 수 있습니다 — 강점과 집중력에 대한 개인 맞춤 풀 분석을 열어 보세요 ($4.99).',
      price: '$4.99',
      includes: [
        '나의 유형 플레이북 — 12페이지, 내 결과에 맞춰 제작',
        '강점 상세, 걸림돌, 그리고 그것에 대한 대응',
        '내 사고 스타일에 맞춘 집중 프로토콜 (90분 블록 설계)',
        '압박과 모호함 속에서 쓰는 결정 플레이북',
        '30일 집중 루틴 워크시트 (인쇄 가능)',
        '나머지 세 유형 플레이북도 — 각 12페이지',
        '즉시 PDF 다운로드 · 어떤 기기에서도 열림'
      ]
    },

    ui: {
      skip: '본문으로 바로가기',
      chip: '15문항 · 약 3분',
      langGroup: '언어',
      docTitle: 'Cognify Snapshot — 3분 인지 스타일 테스트',
      metaDescription: '짧은 15문항, 약 3분이면 나의 인지 스타일을 한눈에 보는 스냅샷. 자가 성찰과 오락 목적이며, 임상·진단용 테스트가 아닙니다.',
      ogTitle: 'Cognify Snapshot — 3분 인지 스타일 테스트',
      ogDescription: '15문항, 약 3분이면 나의 인지 스타일을 한눈에. 무료, 회원가입 없음. 자가 성찰과 오락 목적입니다.',

      eyebrowIntro: '인지 스타일 테스트',
      heroTitle: '내 머릿속은<br class="br-desk" /> 실제로 어떻게 돌아갈까.',
      heroLede: '무료 테스트로 결과를 먼저 확인하세요. 더 자세한 리포트가 필요할 때만 이어가면 됩니다.',
      startCta: '무료 테스트 시작하기',
      ctaNote: '회원가입 없음 · 설치 없음',
      factQ: '문항',
      factMin: '분',
      factArch: '가지 유형',
      factFree: '무료 스냅샷',
      archStripLabel: '네 가지 유형',
      archName1: '설계자형',
      archName2: '신호 탐지형',
      archName3: '지도 제작형',
      archName4: '탐험가형',
      arch1short: '구조적 · 분석적',
      arch2short: '분석적 · 적응적',
      arch3short: '창의적 · 구조적',
      arch4short: '창의적 · 적응적',
      noteMeasureH: '무엇을 보는가',
      noteMeasureP: '일상의 네 축 — 분석적, 창의적, 구조적, 적응적 — 에 대해 내가 스스로 보고한 사고 습관입니다.',
      noteNotH: '무엇을 하지 않는가',
      noteNotP: '지능을 측정하지 않고, 의학적·임상적 주장도 하지 않습니다. 판결이 아니라 거울입니다.',

      progressLabel: '질문 {n} / {total}',
      backBtn: '← 이전',
      quizHint: '나에게 더 가까운 답을 고르세요',

      resultEyebrow: '나의 스냅샷',
      youAre: '당신은 ',
      resultDocTitle: '당신은 {name} — Cognify Snapshot',
      mapH: '나의 스타일 지도',
      sitH: '나의 위치',
      axisAnalytical: '분석형',
      axisIntuitive: '직관형',
      axisStructured: '구조형',
      axisAdaptive: '적응형',
      strongest: '가장 강한 성향',
      second: '두 번째 성향',
      worksH: '이 스타일이 빛나는 순간',
      watchH: '주의할 점',
      tryEyebrow: '이번 주 해볼 것',
      radarAria: '스타일 지도: {items}',
      radarItem: '{label} {pct}퍼센트',
      axisCaption: '{left} {lpct} · {right} {rpct} — {side} 쪽으로 {lean} 기울어 있습니다',
      axisBalanced: '{left} {lpct} · {right} {rpct} — 균형에 가깝습니다',
      leanSideAnalytical: '분석형',
      leanSideIntuitive: '직관형',
      leanSideStructured: '구조형',
      leanSideAdaptive: '적응형',
      leanStrong: '강하게',
      leanClear: '뚜렷하게',
      leanSlight: '약간',

      upsellPill: '풀 리포트 · <span id="upsell-price">{price}</span> 1회 결제',
      upsellH: '강점과 집중력, 나에게 맞춘 풀 분석 열기',
      upsellLede: '내 유형 12페이지 플레이북: 강점, 걸림돌, 90분 집중 프로토콜, 결정 플레이북, 30일 루틴 — 1회 결제 $4.99.',
      upsellWhatH: '풀 리포트가 도와주는 세 가지',
      what1: '각 축의 결과를 읽는 순서',
      what2: '강점과 성장 지점을 정리하는 형식',
      what3: '이번 주에 해볼 다음 행동 체크리스트',
      upsellNote: '참고용 자가 점검 도구입니다 — 의학적·심리학적 진단을 대신하지 않습니다.',
      priceNote: '1회 결제 · 즉시 PDF 다운로드',
      unlockBtn: '풀 리포트 열기',
      sampleLink: '샘플 페이지 보기 (PDF)',
      microcopy: 'Gumroad 보안 결제 · 구독 없음',

      shareBtn: '결과 복사',
      restartBtn: '다시 하기',
      toastCopied: '클립보드에 복사했습니다',
      toastCopyFail: '복사하지 못했습니다 — 직접 선택해 복사해 주세요',
      toastAnswerAll: '모든 문항({n}개)에 답해 주세요.',
      shareText: '내 Cognify 스냅샷: {name} — {tagline}\n분석형 {ap}% · 창의형 {cp}% · 구조형 {sp}% · 적응형 {adp}%\n3분 인지 스타일 스냅샷 (자가 성찰·오락 목적).',

      methodSummary: '이 점수가 계산되는 방식 (그리고 한계)',
      methodP1: '15문항은 각각 분석적·창의적·구조적·적응적 네 축에 답 하나씩을 제공합니다. 어떤 축의 점수는 그 답을 몇 번 골랐는지를 15로 나눈 비율입니다. 두 개의 축이 분석적 처리를 직관적(창의적) 처리와, 구조적 작업 방식을 적응적 작업 방식과 비교하고, 그 사분면이 네 유형 중 하나를 정합니다. 동점일 때는 분석적·구조적 쪽으로 정해집니다.',
      methodP2: '이것은 자기보고식 성찰 도구이며 심리측정 도구가 아닙니다. 모집단 규준도, 타당화 연구도, 임상적 의미도 없습니다. 결과는 오늘 내가 고른 답의 패턴을 설명할 뿐, 능력이나 잠재력, 어떤 진단도 뜻하지 않습니다. 자가 성찰과 오락 목적으로만 제공됩니다.',

      checkoutBack: '← 내 결과로 돌아가기',
      orderEyebrow: '주문 요약',
      coTitle: 'Cognify 풀 리포트 키트',
      coSub: '내 결과에 맞춘 구성: {arch}',
      coRow1: '내 유형 플레이북',
      coPdf: 'PDF 12페이지',
      coRow2: '나머지 세 유형 플레이북',
      coRow2val: '각 12페이지, 같은 판',
      coRow3: '30일 집중 루틴 워크시트',
      coRow3val: '인쇄 가능한 PDF',
      coRow4: '형식',
      coRow4val: '즉시 디지털 다운로드 (ZIP, PDF)',
      coRow5: '업데이트',
      coRow5val: '이 판의 무료 개정',
      coRow6: '결제',
      coRow6val: '1회 결제, 구독 없음',
      coTotal: '합계',
      coContinue: '상세 리포트 보기 — $4.99',
      coMicro: '결제는 Gumroad에서 마무리됩니다. 이 페이지에서는 어떤 금액도 청구되지 않습니다.',
      calloutH: '구매 전에 꼭 읽어주세요',
      calloutP1: '이 리포트는 자가 성찰과 오락을 위한 결과물입니다. 표준화된 임상·진단용 IQ 테스트가 아니며, 지능을 측정하거나 성과·소득·성공을 예측하지 않습니다. 이번 세션에서 고른 답의 패턴을 설명하고, 해볼 수 있는 실용적인 연습을 제안합니다. 의학적·교육적·채용 판단을 위한 평가가 필요하다면 자격을 갖춘 전문가와 상담하세요.',
      calloutP2: '디지털 상품: 파일이 즉시 전달되므로 환불은 디지털 상품에 대한 Gumroad의 표준 정책을 따릅니다. 파일이 열리지 않으면 문의해 주세요. 교체해 드립니다.',

      footerCopy: '© 2026 Solokit Lab — 무료 도구·킷 더 보기',
      footerLegal: '자가 성찰·오락 목적',
      footerLocal: '브라우저 안에서만 실행 · 개인정보 미수집',
      footerSample: '샘플 리포트',
      footerSaju: '사주 인사이트 — 무료 사주팔자 차트',
      ariaFooterX: 'Solokit Lab X 계정 — @solokitlab (새 창)',
      ariaFooterThreads: 'Solokit Lab Threads 계정 — @solokit.lab (새 창)',
      crossEyebrow: 'Solokit Lab 더 보기',
      crossTitle: '무료 1탭 시트 · 4-Tracker 번들',
      crossLede: '내 업무도 정리한다면? 오늘 할 일·들어올 돈·연체를 한 탭에 보는 무료 1탭 시트($0)와 견적·파이프라인·콘텐츠·현금흐름 4-Tracker 번들($49, 정가 $79)이 같은 상점에 있어요.',
      crossLite: '무료 1탭 시트 받기 ($0) →',
      crossBundle: '4-Tracker 번들 ($49) →',
      crossLadder: '3단 가격 사다리 보기 →',
      crossSaju: '사주 인사이트 무료로 보기 →',

      dims: { analytical: '분석형', creative: '창의형', structured: '구조형', adaptive: '적응형' },
      archNames: {
        architect: '설계자형',
        signal_hunter: '신호 탐지형',
        cartographer: '지도 제작형',
        explorer: '탐험가형'
      }
    }
  }
};
