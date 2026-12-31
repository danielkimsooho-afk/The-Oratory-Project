/* Original teaching materials for The Oratory Project. All timings and rubrics
   are illustrative learning tools, rather than official competition rules. */
const curriculum = {
 'after-dinner': {
  objective:'Develop a humorous speech in which every comic moment supports a meaningful message.',
  how:'After-dinner speaking works on two levels. At the surface, the speaker offers an entertaining account of a familiar experience. Beneath the humour, the speaker reveals an observation about human behaviour. The audience should leave not only having laughed, but also thinking differently about the subject. Unlike a sequence of unrelated jokes, a strong after-dinner speech has a theme that becomes clearer as the stories develop.',
  concepts:[
   ['Incongruity','Set up a familiar expectation, then reveal an unexpected but logical outcome. When the audience recognises the contradiction, humour can emerge without a forced punchline.'],
   ['Comic escalation','Present related examples in a rising sequence: a minor inconvenience becomes a bigger dilemma, then an absurd consequence. Escalation creates momentum when each example remains connected to the theme.'],
   ['Callback','Bring back an image, phrase or detail from the opening at a later moment. A callback rewards the audience for listening and can give the conclusion a sense of completeness.'],
   ['Satire and self-deprecation','Satire exaggerates a behaviour to expose a flaw; self-deprecation directs the joke at the speaker. Use both thoughtfully, targeting ideas and habits rather than vulnerable people.']
  ],
  timing:{total:'3-minute practice speech',segments:[['Opening anecdote',35],['Comic examples',75],['Underlying insight',45],['Callback and close',25]]},
  sampleTitle:'The group chat that never decided anything',
  sample:[
   ['Opening','Our group chat was called “Quick Planning.” Three days later, we had seventeen messages about where to meet, eleven about what to eat, and absolutely no plan.','A recognisable contradiction establishes the comic premise and invites the audience to relate.'],
   ['Development','Someone suggested pizza. Someone else sent a poll. Then somebody made a separate poll to decide whether the first poll was fair. By this point, I was no longer hungry. I was chairing a small democracy.','The sequence escalates, using precise details and a playful analogy.'],
   ['Insight','The funny thing is that we were so afraid of making the wrong choice that we made no choice at all. Perhaps good planning is not about finding a perfect answer; it is about trusting people enough to make an imperfect decision together.','The speech pivots from jokes to a general observation, without abandoning its original subject.'],
   ['Close','So the next time you join a chat called “Quick Planning,” remember: democracy is wonderful. But sometimes, someone just needs to order the pizza.','The callback revisits the opening situation and makes the main idea memorable.']
  ],
  pitfalls:[['Unrelated jokes','Choose a central theme and remove any joke that would work equally well in a different speech.'],['Explaining the punchline','Pause after an amusing line. Trust the audience to recognise the implication.'],['Preaching after entertaining','Introduce hints of the deeper message while building your humorous examples.']],
  rubric:[['Theme','A discernible idea ties the anecdotes together and leads to an insight.'],['Humour','Original, audience-appropriate humour uses contrast, specificity and timing.'],['Structure','Examples build naturally toward a purposeful ending or callback.'],['Delivery','The performer establishes rapport and varies pacing without rushing laughter.']],
  drills:[['Observation journal','Write down three everyday contradictions you notice this week. Turn one into a premise.'],['Rule of three','Invent two plausible examples of a habit and a third, unexpectedly exaggerated example. Read them aloud.'],['Callback rehearsal','Write one opening image and find two ways to return to it in the conclusion. Record both.']],
  quiz:[{q:'Which feature best distinguishes a strong after-dinner speech from unrelated stand-up jokes?',options:['A fast speaking pace','A central insight connecting the humour','A joke in every sentence'],answer:1,why:'Humour should serve the theme, not replace it.'},{q:'What is the main function of a callback?',options:['To revisit an earlier detail meaningfully','To introduce a completely new subject','To explain why a joke was funny'],answer:0,why:'Returning to an earlier moment creates continuity and can carry the message into the ending.'}]
 },
 impromptu:{
  objective:'Interpret an unseen topic, select an angle and deliver a coherent speech under limited preparation.',
  how:'Impromptu speaking tests the ability to organise thought in real time. The topic may be a word, quotation, question or scenario. A successful response does not need specialised knowledge of every possible subject; it needs a relevant interpretation, a manageable central idea and a reasoned example. The thinking challenge is selection: choose the idea you can support most clearly rather than telling listeners everything you know.',
  concepts:[
   ['Interpretation','Ask what the prompt is really inviting you to discuss. For an abstract word, define it in your own useful way; for a quotation, identify its underlying idea; for a question, answer directly.'],
   ['PREP framework','Point, Reason, Example, Point is a useful compact structure. State an answer, explain the mechanism behind it, illustrate that reasoning, and conclude by returning to the answer.'],
   ['Past–Present–Future','For a topic about change, separate your response into how the issue used to appear, why it matters now, and what could happen next. It works particularly well with social or technological questions.'],
   ['Clock awareness','Reserve time for a conclusion. If you run short of examples, deepen the reasoning you already have rather than adding a disconnected point. If you are ahead of time, finish purposefully.']
  ],
  timing:{total:'2-minute practice speech',segments:[['Interpret and state position',20],['Reason',35],['Example and explanation',45],['Return to position',20]]},
  sampleTitle:'Prompt: “The value of failure”',
  sample:[
   ['Point','Failure is valuable when it changes what we do next. A mistake on its own teaches very little; reflection is what transforms it into progress.','The answer defines “value” and immediately establishes a defensible angle.'],
   ['Reason','When something goes wrong, it provides feedback that success can hide. If a presentation goes smoothly, we may not examine our preparation. If it goes badly, we have a reason to ask which parts were unclear.','This explains a mechanism rather than merely repeating that failure is useful.'],
   ['Example','Imagine a student who loses a debate because the argument was not properly explained. If she only blames the result, nothing changes. If she identifies the missing reasoning, practises it and asks for feedback, that same loss becomes a source of improvement.','A hypothetical scenario gives the abstract claim a concrete illustration.'],
   ['Point','Therefore, the goal should not be to fail more often. It should be to ensure that, when failure comes, it makes our next attempt better.','The ending sharpens the original claim and avoids a simplistic glorification of failure.']
  ],
  pitfalls:[['Misreading the prompt','Paraphrase the prompt before choosing the main argument.'],['Listing instead of explaining','Take one point, ask “why?” and answer with a concrete causal explanation.'],['Running out of time','Use a brief outline and practise giving a complete ending before the timer finishes.']],
  rubric:[['Relevance','Responds to the exact prompt with an intelligible interpretation.'],['Reasoning','Explains why the claim follows and uses an example that supports it.'],['Organisation','Has a purposeful introduction, development and conclusion.'],['Fluency and timing','Uses considered pauses, coherent sentences and an appropriately paced close.']],
  drills:[['One-minute preparation','Write only four keywords: point, reason, example, close. Give a two-minute speech from those words.'],['Two interpretations','Choose an abstract topic and develop two different legitimate interpretations. Speak on the stronger one.'],['No-script repeat','Deliver the same prompt twice using a different example each time. Compare which explanation was clearer.']],
  quiz:[{q:'During preparation, what should you prioritise?',options:['Writing every sentence','Selecting a claim, reason and example','Memorising a joke'],answer:1,why:'A minimal outline allows you to think clearly without becoming dependent on a script.'},{q:'If you have thirty seconds remaining and an unfinished example, what is usually best?',options:['Start another argument','Speed up dramatically','Finish the example briefly and conclude'],answer:2,why:'A complete, relevant speech is more effective than several incomplete ideas.'}]
 },
 persuasive:{
  objective:'Construct a defensible argument that changes an audience’s judgement or motivates a realistic action.',
  how:'Persuasion starts by identifying what the audience currently believes and what you want them to believe or do afterwards. It is not enough to express a strong opinion. You must show why the claim follows from reliable evidence, how the issue affects people, and why your proposal or judgement is preferable to its alternatives. Ethical persuasion recognises the limits of evidence and treats opposing views fairly.',
  concepts:[
   ['Claim, evidence, reasoning','The claim states your position. Evidence gives listeners a reason to accept it. Reasoning explains the logical link between the evidence and claim. A statistic without explanation is not yet an argument.'],
   ['Burden of proof','The speaker must justify the position they advocate. For a policy claim, explain the problem, how the proposed response works, and why its expected benefits outweigh its drawbacks.'],
   ['Counterargument and weighing','State the strongest reasonable objection rather than a weak caricature. Respond with reasoning, then compare outcomes by importance, likelihood, scale or feasibility.'],
   ['Ethical rhetorical appeals','Establish trust (ethos), support conclusions with reasoning (logos), and make the stakes meaningful (pathos). Emotion can illustrate a consequence, but must not substitute for evidence.']
  ],
  timing:{total:'4-minute practice speech',segments:[['Hook and thesis',35],['Problem and evidence',70],['Proposal and counterargument',95],['Call to action',40]]},
  sampleTitle:'Make student-led initiatives easier to start',
  sample:[
   ['Thesis','Schools should give students clearer pathways to start clubs, campaigns and small community projects. Participation should not depend on already knowing the right teacher to ask.','The proposal is specific enough to evaluate, with a clear desired change.'],
   ['Mechanism','Imagine two students with equally good ideas. One knows which teacher approves a project; the other has no idea where to begin. A single application process, with a named staff adviser, could reduce that difference and help students understand how to turn ideas into action.','The hypothetical comparison makes the causal mechanism visible. A competition-ready speech should add relevant verified evidence.'],
   ['Counterargument','Some may worry that an open system creates additional work for staff. That is a genuine concern. A small pilot could limit the number of projects, establish clear deadlines and evaluate the workload before expansion.','Acknowledging a credible cost improves the argument; the response proposes a proportionate alternative.'],
   ['Action','Let us begin with one term, a simple proposal form and a review at the end. Our school should judge student initiatives by the quality of their ideas, not by how easily they find a doorway.','The closing requests a feasible action and returns to the principle of fair access.']
  ],
  pitfalls:[['Unsupported assertion','Find credible evidence, qualify it and explain how it supports your claim.'],['Straw-manning the opposition','Address the objection a thoughtful opponent would actually raise.'],['Vague call to action','Specify who should do what, when and why the first step is realistic.']],
  rubric:[['Thesis','The audience knows exactly what position or action is advocated.'],['Evidence and analysis','Sources are credible; the speech explains links, effects and limitations.'],['Counterargument','Meaningful alternatives are recognised and weighed fairly.'],['Audience impact','The message connects to listeners’ priorities and concludes with a purposeful request.']],
  drills:[['Argument chain','For each main claim, write “because,” a source or example, and “therefore.” Check that each step follows.'],['Steelman','Write the strongest argument against your position. Give a thirty-second response without mocking its advocate.'],['Evidence audit','Identify every factual assertion in a draft. Verify each one or rephrase it honestly as a possibility or hypothesis.']],
  quiz:[{q:'A statistic is included in a speech. What is still necessary?',options:['An explanation of how it supports the claim','A louder delivery','A second statistic regardless of relevance'],answer:0,why:'Evidence is meaningful only when its relevance and limitations are explained.'},{q:'Which counterargument method is strongest?',options:['Ignore objections','Use the weakest opposing view','Present and respond to a credible objection'],answer:2,why:'Fairly responding to the strongest alternative shows why the proposed position is preferable.'}]
 },
 informative:{
  objective:'Explain a topic accurately and accessibly so the audience can understand and remember it.',
  how:'Informative speaking reduces the gap between what a speaker knows and what listeners understand. Begin with the audience’s existing knowledge, establish a defined learning goal and sequence ideas in a way that makes the unfamiliar familiar. A speech can be engaging without arguing that the audience should support a particular policy. The measure of success is whether listeners can accurately explain the concept afterwards.',
  concepts:[
   ['Audience adaptation','Identify what listeners already understand and which concepts need definition. Explain a technical term at first use; avoid treating specialised vocabulary as a measure of intelligence.'],
   ['Organisational patterns','Chronological order explains a sequence; spatial order describes relationships in space; topical order groups aspects; cause and effect explains why something happens. Choose the pattern that fits your topic.'],
   ['Analogy and limits','A familiar comparison can illuminate a new idea, but every analogy has boundaries. Explain where it applies and where the actual concept differs.'],
   ['Signposting and retention','Preview your main ideas, announce transitions clearly, and summarise the takeaway. Listeners cannot reread a spoken sentence, so repetition of the main concept can help.']
  ],
  timing:{total:'3-minute practice speech',segments:[['Orientation and definition',30],['First concept',50],['Second concept and illustration',65],['Summary',35]]},
  sampleTitle:'How a library catalogue helps you find a book',
  sample:[
   ['Orientation','Imagine walking into a library with thousands of books and no labels. Even if the book you need is somewhere in the building, finding it would take enormous effort. A catalogue solves that problem by connecting a search to a location.','A familiar problem establishes why the explanation matters.'],
   ['Explanation','A catalogue is a searchable record of the library’s collection. When you enter a title, author or subject, you can see matching records. Each record can tell you whether a copy is available and give you a reference that points to its location.','The speaker defines the concept and explains the process in order.'],
   ['Analogy','Think of the catalogue as a map rather than the book itself. The map does not contain the story, but it tells you where to look. Digital catalogues can also point directly to electronic resources.','The analogy clarifies a relationship while distinguishing the tool from its content.'],
   ['Summary','So a catalogue has two main jobs: helping you discover the resource and helping you locate it. It transforms a building full of books into a collection you can actually use.','The ending reinforces the two core functions without introducing unrelated material.']
  ],
  pitfalls:[['Trying to explain too much','Reduce the topic to one question a listener can answer by the end.'],['Unexplained technical words','Use a plain-language definition and a concrete demonstration.'],['Turning explanation into advocacy','Describe mechanisms and perspectives fairly unless the format explicitly asks for a position.']],
  rubric:[['Accuracy','Key concepts are factually correct and uncertainties are identified.'],['Accessibility','Definitions, examples and analogies match the audience’s knowledge.'],['Organisation','Information follows a clear, appropriate sequence.'],['Learning outcome','Listeners can recall or explain the central idea after the speech.']],
  drills:[['Explain to a beginner','Choose a familiar school topic and explain it without using specialist words for the first minute.'],['Sequence cards','Write three concepts on cards. Reorder them until the explanation builds naturally.'],['Teach-back','Ask a listener to explain the idea back to you. Revise the parts they misunderstood.']],
  quiz:[{q:'Which structure is best for explaining how a seed grows over time?',options:['Chronological','A random list','An unrelated narrative'],answer:0,why:'Chronological order makes sequential changes easy to follow.'},{q:'What is the strongest check that an informative speech succeeded?',options:['The speaker used many complex terms','The audience applauded loudly','Listeners can explain the concept accurately'],answer:2,why:'The purpose of an informative speech is understanding, not simply impressive delivery.'}]
 },
 extemporaneous:{
  objective:'Develop a researched, logically structured answer to a question within a limited preparation period.',
  how:'Extemporaneous speaking sits between prepared and impromptu speech. The question is revealed shortly before delivery, but the speaker can often draw on previously studied issues, relevant reading and permitted research. Unlike impromptu responses, factual analysis and external evidence are especially valuable. Rules differ: always check permitted materials, preparation length and speaking time for your event.',
  concepts:[
   ['Question diagnosis','Clarify whether the question asks for a prediction, an evaluation or a policy judgement. “Will it work?” requires a different answer from “Should it happen?”'],
   ['Research triage','Prioritise trustworthy sources that directly answer the question. Record the key finding, publication or institution, date and relevant limitations; discard attractive but tangential facts.'],
   ['Analytical hierarchy','Give a direct answer, then group the analysis into two or three distinct reasons. Each reason should explain an effect and show its significance rather than repeat the thesis.'],
   ['Comparison and uncertainty','When the answer depends on several conditions, explain which matters most and why. Distinguish evidence of past outcomes from predictions about future outcomes.']
  ],
  timing:{total:'4-minute practice speech',segments:[['Context and verdict',45],['First reason',65],['Second reason and weighing',95],['Conclusion',35]]},
  sampleTitle:'Question: Should cities prioritise public transport over private cars?',
  sample:[
   ['Answer','In dense urban areas, investment should generally prioritise reliable public transport where demand and infrastructure make that approach viable. However, this does not eliminate the need for private vehicles in every setting.','The answer is direct but qualified, addressing the geographic context.'],
   ['Analysis','The first reason is space efficiency. A busy corridor has a limited amount of road space. Moving more travellers together can reduce the space required per person, provided the service is used and operates reliably.','This explains a plausible mechanism; a researched competition speech would add relevant transport data rather than invent a numerical claim.'],
   ['Comparison','The second issue is access. Public transport can benefit people who cannot drive, yet routes that overlook low-density neighbourhoods may leave those residents underserved. This means service design matters more than simply purchasing vehicles.','The argument weighs a benefit against an implementation challenge.'],
   ['Verdict','Priority should therefore mean investing first where shared transport solves a demonstrable mobility problem, while preserving alternatives for areas and journeys it cannot serve effectively.','The conclusion answers the original question and sets out the decisive condition.']
  ],
  pitfalls:[['A background lecture instead of an answer','State your verdict early and test every main point against the exact question.'],['Facts without analysis','Explain the mechanism and significance of each cited finding.'],['False certainty','Use conditional language where outcomes depend on unknowns or implementation.']],
  rubric:[['Direct answer','The verdict responds to the precise question and remains consistent.'],['Research','Evidence is relevant, accurately attributed and interpreted responsibly.'],['Depth','Reasons are distinct and developed, with comparison or evaluation where needed.'],['Delivery','The speech is clear, controlled and evidence is integrated naturally.']],
  drills:[['Headline to question','Pick a reputable news report. Convert its subject into one prediction question and one policy question.'],['Three-source summary','Compare three reliable sources on one issue; write one sentence on what each establishes and what it cannot establish.'],['Timed planning','Take ten minutes to prepare a two-minute analytical answer with a verdict and two reasons.']],
  quiz:[{q:'How does extemporaneous speaking usually differ from impromptu speaking?',options:['No clear structure is needed','It often emphasises research and analysis with limited preparation','The audience provides the whole script'],answer:1,why:'Extemporaneous events generally value a researched answer, though rules vary.'},{q:'A question asks “Will a policy succeed?” What should the answer emphasise?',options:['Whether the speaker personally likes it','Conditions, evidence and likely outcomes','An unrelated history of the issue'],answer:1,why:'A prediction requires analysis of implementation and uncertainty, not just personal preference.'}]
 },
 interpretive:{
  objective:'Communicate the meaning of a literary selection through deliberate, text-informed performance choices.',
  how:'Interpretive speaking begins with close reading. The text is the foundation, while the speaker makes the meaning audible through voice, pacing, emphasis, facial expression and appropriate movement. It is not simply dramatic acting or recitation: the performer should demonstrate an understanding of the narrator, character, conflict and emotional progression. Follow the event’s rules on selection, attribution, memorisation and use of accessories.',
  concepts:[
   ['Subtext','Subtext is meaning implied beneath the spoken words. A character may say “I am fine” while feeling disappointed; emphasis or hesitation can suggest the contrast without adding words.'],
   ['Character and perspective','Identify who is speaking, what they want, and whom they address. Distinguish viewpoints with consistent but subtle changes in vocal quality or posture, avoiding stereotypes.'],
   ['Emotional arc','Mark the turning points in the text where information, emotion or intention shifts. Build contrast gradually rather than playing every line with maximum intensity.'],
   ['Vocal scoring','Annotate a working copy: underline significant words, mark pauses, note changes in pace, and practise the phrasing. Each choice should serve the meaning of the text.']
  ],
  timing:{total:'2-minute practice performance',segments:[['Brief context',20],['Establish voice and setting',35],['Build and resolve the emotional arc',50],['Final line and silence',15]]},
  sampleTitle:'Original practice passage: The last seat',
  sample:[
   ['Setting','The hall was almost empty. Chairs stood in uneven rows. At the very back, one seat remained unfolded. I stood beside it longer than I needed to.','Begin with measured pacing. Let the physical details establish a quiet, reflective setting.'],
   ['Conflict','“We should go,” my brother said. I nodded, but my hand was still resting on the chair. For a moment I wanted to tell him that leaving felt like admitting something was over.','Differentiate the brother with a restrained shift of voice. Slow down on “something was over” to reveal the narrator’s hesitation.'],
   ['Turning point','Instead, I folded the chair. The little click sounded unexpectedly loud. My brother reached for the other side, and together we carried it toward the door.','The action changes the emotional direction. A short pause after “click” can give the small sound significance.'],
   ['Resolution','Perhaps endings do not always arrive with a great announcement. Sometimes they are simply two people carrying a chair into the next room.','Allow warmth to emerge through the ending. Keep gestures economical so the text remains central.']
  ],
  pitfalls:[['Overacting every line','Reserve the strongest changes in voice and expression for actual turning points.'],['Performing without understanding','Annotate the speaker’s intention and emotional change before rehearsing.'],['Losing textual clarity','Keep articulation intelligible; do not let gestures or character voices obscure the words.']],
  rubric:[['Textual interpretation','Performance choices reveal a coherent reading of the selection.'],['Character and perspective','Narrative voice and any characters remain distinguishable and credible.'],['Vocal technique','Pace, emphasis and pauses communicate meaning clearly.'],['Emotional progression','The performance develops contrast and resolves with purpose.']],
  drills:[['Meaning through emphasis','Say “I never said that” while stressing a different word each time. Discuss how the meaning changes.'],['Mark the turning point','Choose an original or authorised passage and mark the moment the speaker’s intention changes.'],['Two deliveries','Perform the same passage first with restraint, then with greater energy. Choose what best fits the text.']],
  quiz:[{q:'What should determine a performer’s vocal and physical choices?',options:['Whatever attracts the greatest attention','The interpretation and intention of the text','The longest possible pauses'],answer:1,why:'Performance choices should communicate the text’s meaning rather than distract from it.'},{q:'What does “subtext” mean?',options:['The implied meaning beneath the words','The final word count','The title of the selection'],answer:0,why:'Subtext is what the language implies but does not directly state.'}]
 },
 ceremonial:{
  objective:'Recognise an occasion, honour its participants and express a shared value with sincerity.',
  how:'Ceremonial speaking is closely connected to the moment in which it is delivered. A tribute, welcome, toast, introduction or graduation address has a particular audience, emotional atmosphere and purpose. The speech succeeds if it helps participants understand why the occasion matters. Specificity is essential: it is more powerful to illustrate what someone did than to offer a list of generic compliments.',
  concepts:[
   ['Occasion and protocol','Understand whom you are addressing, what is being marked and the expected level of formality. Introductions may need accurate names and roles; toasts may need brevity.'],
   ['Shared values','A ceremonial speech uses a person or event to illustrate qualities the audience recognises, such as dedication, generosity, courage or belonging.'],
   ['Specific tribute','Select a concrete action or moment that reveals a quality. Explain how it affected another person or the community instead of relying on superlatives.'],
   ['Emotional appropriateness','Choose a tone suited to the occasion. A celebratory toast may use gentle humour, while a reflective tribute should allow room for complexity and silence.']
  ],
  timing:{total:'2-minute practice tribute',segments:[['Acknowledge occasion',20],['Specific personal example',45],['Shared significance',40],['Closing thanks',15]]},
  sampleTitle:'Original tribute: Thank you to a mentor',
  sample:[
   ['Recognition','Today, I want to thank a mentor who reminded us that learning is not the same thing as getting everything right.','A precise value sets the speech’s purpose without exaggerated praise.'],
   ['Example','Imagine a student arriving with an unfinished project, expecting criticism. Instead of giving the student the answer, this kind of mentor asks a question: what have you tried, and what would you try next? That question turns a mistake into an invitation to keep going.','The example is explicitly illustrative; a personal tribute would use a true memory with appropriate permission.'],
   ['Significance','What makes such guidance valuable is not simply the result on a page. It is the confidence a learner gains when someone takes their effort seriously. The lessons remain useful long after the original project is finished.','Connects an individual action to a broader shared value.'],
   ['Close','To the mentors who see potential before we recognise it ourselves: thank you for teaching us how to begin again.','A concise close centres gratitude and suits the occasion.']
  ],
  pitfalls:[['Generic praise','Replace adjectives with a specific memory or action.'],['Making the speech about yourself','Use personal experiences to illustrate the honouree or occasion, not to claim attention.'],['Inappropriate humour','Consider audience, cultural context and emotional stakes before using a joke.']],
  rubric:[['Occasion fit','Tone, length and formality suit the event.'],['Specificity','Examples make the person, value or occasion meaningful.'],['Sincerity','Language feels genuine and respectful rather than exaggerated.'],['Audience connection','The ending reinforces a shared feeling or point of recognition.']],
  drills:[['Three qualities','Write three qualities of a person you admire and a genuine example for each.'],['Same person, different occasion','Write a thirty-second introduction and a one-minute tribute for the same person. Notice the different purpose.'],['Concise close','Write three final lines of gratitude. Choose the one that feels specific and sincere.']],
  quiz:[{q:'What makes praise in a tribute particularly effective?',options:['The number of compliments','A specific example showing a meaningful quality','A very long speech'],answer:1,why:'A concrete action helps the audience understand the reason for the praise.'},{q:'Before writing a ceremonial speech, what matters most?',options:['The occasion and audience','The most complicated rhetorical device','The number of slides'],answer:0,why:'The occasion determines the appropriate purpose, tone and content.'}]
 },
 storytelling:{
  objective:'Use narrative structure, selective detail and reflection to communicate a meaningful experience.',
  how:'Storytelling draws listeners into a sequence of events and gives them a reason to care about what happens next. A story is more than a chronological account: a central character wants something, faces uncertainty or conflict, and encounters a change. In a public-speaking context, the experience should lead to an insight that matters beyond the event itself.',
  concepts:[
   ['Narrative tension','Establish a question the listener wants answered: will the character succeed, understand something or make a choice? Reveal details at the point they become relevant.'],
   ['Show, then reflect','Concrete actions, sensory details and brief dialogue can create a scene. Follow important moments with reflection so listeners understand why the events matter.'],
   ['Selective detail','A speech cannot include everything that happened. Preserve details that reveal character, build tension or support the insight; compress routine transitions.'],
   ['Turning point and theme','The turning point changes the character’s understanding or situation. The ending should show what that change means, not attach an unrelated moral.']
  ],
  timing:{total:'3-minute practice story',segments:[['Setting and desire',35],['Conflict and build',65],['Turning point',45],['Resolution and meaning',35]]},
  sampleTitle:'Original fictional story: The unasked question',
  sample:[
   ['Setting','At the first meeting of the science club, everyone seemed to know exactly what they were doing. I had copied the instructions twice, but I still did not understand how to begin.','The scene establishes a character who wants to belong, with a clear obstacle.'],
   ['Conflict','I watched the others connect their wires. I moved mine around, hoping that the appearance of concentration would count as understanding. Then the teacher announced that we had five minutes left.','Specific actions create tension and show the character avoiding a question.'],
   ['Turning point','A student beside me looked at the same instructions and raised a hand. “Why does this part go here?” she asked. The teacher explained it. I realised that the question I had been afraid to ask was a question someone else needed answered too.','The central change comes through an action, rather than an abstract statement.'],
   ['Resolution','The next week, I was the one who raised my hand. I did not become the person with all the answers. I became the person willing to ask for one. And that turned out to be a better way to learn.','The final insight emerges directly from the events and completes the arc.']
  ],
  pitfalls:[['Too much background','Begin close to the conflict and give context only when needed.'],['No change','Identify what the character wants, what gets in the way, and what changes.'],['An unrelated moral','Find the insight inside the story’s actions and turning point.']],
  rubric:[['Narrative clarity','The listener understands the character, situation and sequence.'],['Tension','A meaningful conflict keeps the audience invested.'],['Detail and delivery','Selected scenes, voice and pace bring the narrative to life.'],['Theme','The ending communicates an insight earned by the experience.']],
  drills:[['Story in four beats','Write setting, conflict, turning point and meaning in one sentence each. Expand them aloud.'],['Cut the excess','Record a two-minute story, remove one irrelevant detail and listen to the difference.'],['Change the opening','Start the same story once with setting and once at the moment of tension. Compare audience interest.']],
  quiz:[{q:'Which element makes a sequence of events into a purposeful narrative?',options:['A conflict and meaningful change','A list of every event','A complicated vocabulary'],answer:0,why:'Conflict and change create a reason for the audience to follow the sequence.'},{q:'Which detail should normally remain in the speech?',options:['Every date and location','Details that reveal character, tension or meaning','Only descriptions of scenery'],answer:1,why:'Selective detail builds a focused narrative rather than overwhelming the listener.'}]
 }
};
