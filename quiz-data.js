/* Cognify Snapshot — quiz content (15 questions) and result copy.
 * Each question has exactly one option per dimension, in a varied order,
 * so no dimension is favoured by position. All copy is original.
 */
window.COGNIFY_CONTENT = {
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
  }
};
