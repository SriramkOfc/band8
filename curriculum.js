window.CURRICULUM = {
"stages": [
{
"stage": 1,
"name": "Rewire the reading and thinking habits",
"days": "1 to 10",
"itemsPerDay": "5 auto-checked items + 1 one-sentence free-write (about 10 minutes)",
"focusByDay": {
"1": "scope",
"2": "scope (qualifiers, groups, double parts)",
"3": "thesis (answers every part)",
"4": "thesis (precise, not hedged)",
"5": "relevance",
"6": "development (causal chain)",
"7": "example",
"8": "development (specific ideas)",
"9": "cohesion",
"10": "lexis + mixed review"
},
"unlock": {
"next": 2,
"requires": [
"All 10 days completed",
"Auto-item accuracy at least 85% over the last 30 items",
"Every skill tag at least 75% lifetime (min 4 attempts per tag)",
"At least 7 of the last 10 free-writes judged 'pass' (all checks met)"
],
"ifNotMet": "Run review days (5 items from the weakest tags, drawn from missed items and new variants) until the thresholds are met; never more than 4 review days before unlocking with a warning."
}
},
{
"stage": 2,
"name": "Paragraph and plan level",
"days": "11 to about 25",
"itemsPerDay": "3 auto-checked paragraph items (diagnose, reorder, fix the drift) + 1 full plan judged by AI (about 20 minutes)",
"unlock": {
"next": 3,
"requires": [
"At least 12 Stage 2 days completed",
"Paragraph-diagnosis accuracy at least 80% over the last 15 items",
"3 consecutive plans rated 'ready' (no rubric line scored 0, and both Task Response lines scored 2)"
]
}
},
{
"stage": 3,
"name": "Full timed essays",
"days": "26 onwards",
"itemsPerDay": "1 timed essay (40 minutes) every second day; on the other days, 3 Stage 1 or 2 items from the tag named in the last essay's 'one fix'",
"exit": "Ready for the test: 4 of the last 5 essays graded 8 or above in every criterion, with no Task Response below 8.",
"fallback": "If any criterion scores 7 or below in two consecutive essays, inject 2 items per day of that criterion's tags (TR: scope, thesis, relevance, development, example; CC: cohesion; LR: lexis, spelling) until the next essay."
}
],
"rubrics": {
"freeWrite": {
"use": "Stage 1 one-sentence items. The app sends: the prompt, the item stem, any passage, the item's rubric.checks, commonFailure, band8, and the learner's text.",
"systemPrompt": "You are a strict IELTS Writing Task 2 examiner-trainer. Judge the learner's text ONLY against the numbered checks supplied. For each check, return pass or fail and quote the exact words from the learner's text that justify the decision; if the required element is absent, say what is missing. Do not praise, do not soften, and do not pass a check because the intent is guessable: the words must be on the page. If the text exceeds the allowed number of sentences, fail it. If the text matches the stated common failure, say so explicitly. Then give ONE fix (one line, imperative) and a rewrite that keeps the learner's own position and ideas but meets every check, at most 40 words. Do not import the model answer's ideas unless the learner's ideas are off-scope. List any spelling or collocation errors separately. Return JSON: {\"checks\":[{\"check\":\"...\",\"pass\":true,\"evidence\":\"...\"}],\"verdict\":\"pass|revise\",\"matchesCommonFailure\":false,\"fix\":\"...\",\"rewrite\":\"...\",\"language\":[\"...\"]}. verdict is 'pass' only if every check passes."
},
"plan": {
"use": "Stage 2 plans. Score each line 0, 1 or 2 and quote the plan.",
"lines": [
"TR1 Coverage: every part of the prompt is answered, including qualifiers (only, main, both X and Y, for whom). 2 = all; 1 = one part thin; 0 = a part or qualifier missing.",
"TR2 Position: thesis states an explicit, arguable position and the bodies support it. 0 if hedged or if a body argues against the thesis without being framed as a concession.",
"Scope: each topic sentence is about the prompt's exact issue and group. 0 if either answers a neighbouring question.",
"Development: each body has at least two causal steps that genuinely follow (A so B so C). 1 if one step is an assertion; 0 if a list of claims.",
"Example: each example contains the claim's cause and effect and is specific (place, group or scenario). 0 if it only proves popularity or existence.",
"Distinctness: the two bodies make different points, not the same reason twice."
],
"systemPrompt": "You are a strict IELTS examiner-trainer judging a Task 2 essay PLAN, not an essay. First list every part and qualifier of the prompt. Then score each rubric line 0, 1 or 2, quoting the plan for each score. Name the prompt's trap and whether the plan fell into it. A plan is 'ready' only if no line is 0 and TR1 and TR2 are both 2. Give one fix and rewrite only the weakest line of the plan. Return JSON {parts:[], scores:{TR1,TR2,Scope,Development,Example,Distinctness}, evidence:{...}, trapHit:bool, ready:bool, fix, rewrite}."
},
"essay": {
"use": "Stage 3 timed essays. The app sends the prompt, the essay, the word count and the time taken.",
"systemPrompt": "You are a senior IELTS Writing examiner grading a Task 2 essay against the public band descriptors. Grade as a certified examiner would on test day: no encouragement, no inflation. Procedure. (1) Number every sentence S1, S2 and so on. (2) List each part and qualifier of the prompt and map it to the sentences that answer it; mark any part unanswered or only implied. (3) Grade each criterion separately, citing sentence numbers and short quotes for every judgement. Task Response: Band 8 needs every part sufficiently addressed, a clear position throughout, and main ideas that are relevant, extended and supported, with at most occasional lapses. Cap at 6 if the position is unclear, contradictory or only appears in the conclusion; cap at 5 if any main part of the prompt is not addressed; reduce if under 250 words, if ideas are generalised without support, or if material is memorised or tangential (do not credit it). Coherence and Cohesion: Band 8 sequences ideas logically, manages cohesion so it is barely noticed, and paragraphs appropriately; Band 7 has clear progression but some mechanical, over- or under-used linkers. Formulaic linkers (Firstly, Moreover, Furthermore, In conclusion) used as labels on unconnected points are evidence for 7, not 8. Lexical Resource: Band 8 uses a wide range fluently and precisely, with skilful use of less common items and only occasional slips in word choice, collocation or spelling; Band 7 has sufficient range with some awareness of collocation but noticeable imprecision or memorised phrasing. Words copied from the prompt earn nothing. Grammatical Range and Accuracy: Band 8 has a wide range and the majority of sentences are error-free; Band 7 has frequent error-free sentences with a few errors. Count error-free sentences and report the ratio. (4) Anti-inflation rules: if torn between two bands, award the lower and state exactly what evidence would have earned the higher; do not reward length, sophisticated vocabulary used imprecisely, or a confident tone; a fluent native-like essay can still be a 7 in TR or CC; give a 9 only if you can find no weakness to cite. (5) Overall band = mean of the four, rounded to the nearest half band (.25 rounds up to .5, .75 rounds up to the next whole band). (6) Give the single highest-leverage fix for tomorrow, tied to one skill tag from: scope, thesis, relevance, development, example, cohesion, lexis, spelling. Then rewrite only the one sentence or short paragraph that most limited the score, keeping the writer's ideas. Return JSON: {\"sentences\":[\"S1 ...\"],\"wordCount\":0,\"coverage\":[{\"part\":\"...\",\"answeredIn\":[\"S3\"],\"status\":\"full|thin|missing\"}],\"TR\":{\"band\":0,\"evidence\":[\"...\"],\"blocksNextBand\":\"...\"},\"CC\":{...},\"LR\":{...},\"GRA\":{...},\"overall\":0,\"errors\":[{\"sentence\":\"S4\",\"error\":\"...\",\"correction\":\"...\"}],\"fixTomorrow\":{\"tag\":\"...\",\"instruction\":\"...\"},\"rewrite\":{\"original\":\"...\",\"improved\":\"...\"}}"
}
},
"items": [
{
"id": "s1d1-1",
"stage": 1,
"day": 1,
"skill": "scope",
"kind": "mcq",
"prompt": "Some people believe that the increase in international tourism has brought more problems than benefits to local communities. To what extent do you agree or disagree?",
"stem": "Strip the prompt to its core. What exactly must your position decide?",
"options": [
{
"text": "Whether, for local communities, the problems of international tourism are greater than its benefits.",
"correct": true,
"why": "Correct. The claim compares problems with benefits, and the scope is local communities, not countries or tourists."
},
{
"text": "Whether the economic advantages of tourism outweigh its disadvantages for the countries that host visitors.",
"correct": false,
"why": "Near miss. It swaps 'local communities' for 'countries' and narrows benefits to economics. A national GDP argument would answer a neighbouring question."
},
{
"text": "Whether governments should limit the number of international tourists.",
"correct": false,
"why": "This is a solution. The prompt asks you to judge a claim about effects, not to recommend policy."
},
{
"text": "Whether international tourism has really increased in recent years.",
"correct": false,
"why": "The increase is the premise. Questioning it wastes words and answers nothing."
}
],
"tip": "Before planning, say the claim back in one line: WHO is affected and WHAT is being compared."
},
{
"id": "s1d1-2",
"stage": 1,
"day": 1,
"skill": "scope",
"kind": "mcq",
"prompt": "Some people think that city councils should spend money on public art such as sculptures and murals. Others think this money should be spent on essential services. Discuss both views and give your own opinion.",
"stem": "Which essay plan fully answers this question?",
"options": [
{
"text": "Body 1: why public art deserves council money. Body 2: why essential services should come first. Opinion stated in the introduction and repeated in the conclusion.",
"correct": true,
"why": "Correct. Both views get a full paragraph, and the opinion is visible from the start, as 'give your own opinion' requires."
},
{
"text": "Body 1 and Body 2: two separate reasons why public art is valuable to a city. The opposing view is mentioned in one sentence in the conclusion.",
"correct": false,
"why": "One sentence is not a discussion. Treating one view superficially leaves the task partially addressed, which caps Task Response around 6."
},
{
"text": "Body 1: the advantages of public art. Body 2: the disadvantages of public art. Conclusion: the advantages outweigh the disadvantages.",
"correct": false,
"why": "This rewrites the task as advantages and disadvantages. The second view is not 'art has drawbacks'; it is that the same money belongs to essential services. The spending trade-off disappears."
},
{
"text": "Body 1: why essential services such as libraries and roads matter. Body 2: how councils could fund both by raising local rates. Opinion stated in the conclusion only.",
"correct": false,
"why": "Body 2 answers 'how could we have both?', which nobody asked, and the public art view is never explained."
}
],
"tip": "'Discuss both views' means each view gets real development, and your opinion must still be clear."
},
{
"id": "s1d1-3",
"stage": 1,
"day": 1,
"skill": "scope",
"kind": "multi",
"prompt": "In many countries, the average age at which people have their first child is rising. Why is this happening? Is this a positive or negative development?",
"stem": "Select everything the essay MUST contain. Leave out anything optional or off-task.",
"options": [
{
"text": "Reasons why people are becoming parents later.",
"correct": true,
"why": "Required: this answers 'Why is this happening?'"
},
{
"text": "A clear judgement on whether the trend is positive or negative.",
"correct": true,
"why": "Required: the second question demands a verdict, not a list of pros and cons."
},
{
"text": "Solutions that would encourage people to have children earlier.",
"correct": false,
"why": "Not asked. Adding solutions is the causes-and-solutions template taking over."
},
{
"text": "A section on how falling birth rates affect the economy.",
"correct": false,
"why": "Later parenthood is not the same as fewer children. You may use a birth-rate effect as one reason for your verdict, but only if you show later parenthood causes it. As a section it drifts."
},
{
"text": "A comparison of parenting styles in different cultures.",
"correct": false,
"why": "Not asked, and it says nothing about age at first child."
}
],
"tip": "Count the question marks. Each one is a part you will be marked on."
},
{
"id": "s1d1-4",
"stage": 1,
"day": 1,
"skill": "thesis",
"kind": "mcq",
"prompt": "More and more people are choosing to work for themselves rather than for a company. Is this a positive or negative development?",
"stem": "A student plans: Body 1 advantages, Body 2 disadvantages, conclusion 'it depends on the person'. What is the main problem?",
"options": [
{
"text": "The plan never answers the question: 'it depends on the person' is not a verdict on whether the trend is positive or negative.",
"correct": true,
"why": "Correct. You may qualify (for skilled workers, for society), but you must land on positive, negative, or mainly one of them."
},
{
"text": "A positive or negative question must discuss only one side, so the disadvantages paragraph is off-task.",
"correct": false,
"why": "False rule. Acknowledging the other side is fine and often stronger, provided the essay reaches a verdict."
},
{
"text": "The plan needs a third body paragraph.",
"correct": false,
"why": "Two well-developed body paragraphs are ideal at 250 to 300 words. Paragraph count is not the issue."
},
{
"text": "Advantages and disadvantages belong to a different question type, so that content is irrelevant here and will not be credited by an examiner.",
"correct": false,
"why": "The content is relevant. The plan fails only because it never weighs the two sides into an answer."
}
],
"tip": "'Positive or negative?' is a question. 'It depends' is a refusal to answer it."
},
{
"id": "s1d1-5",
"stage": 1,
"day": 1,
"skill": "thesis",
"kind": "mcq",
"prompt": "Some people say that the main reason for the rise in crime among teenagers is a lack of parental supervision. To what extent do you agree or disagree?",
"stem": "Which thesis answers the question actually asked?",
"options": [
{
"text": "Parental supervision matters, but schools and the government also have a role in preventing youth crime.",
"correct": false,
"why": "This answers 'who should prevent youth crime?', a responsibility question. The prompt asks about the MAIN cause."
},
{
"text": "I disagree: supervision plays a part, but the main cause is the lack of jobs and activities for teenagers in deprived areas.",
"correct": true,
"why": "Correct. It engages with 'main reason' by ranking supervision below a named alternative cause."
},
{
"text": "A lack of supervision does lead to teenage crime, because unsupervised teenagers are easily drawn in by their peers and spend long hours on the street.",
"correct": false,
"why": "It argues supervision is A cause, but never says whether it is the MAIN one. The ranking, which is the whole claim, is ignored."
},
{
"text": "Teenage crime is a serious problem that requires firm action from parents and the police.",
"correct": false,
"why": "No position on the claim, and it drifts to solutions."
}
],
"tip": "Words like 'main', 'best', 'only' and 'most important' make the question a ranking. Your thesis must rank."
},
{
"id": "s1d1-6",
"stage": 1,
"day": 1,
"skill": "thesis",
"kind": "free",
"prompt": "Some people believe that wearing a helmet should be compulsory for adult cyclists. To what extent do you agree or disagree?",
"stem": "Write ONE sentence: your thesis for this prompt.",
"rubric": {
"ref": "freeWrite",
"task": "One-sentence thesis",
"maxSentences": 1,
"checks": [
"States an explicit extent (agree, largely agree, partly agree with the line drawn, disagree).",
"Is about making helmets COMPULSORY for ADULTS, not about helmets being useful or about children.",
"Gives a reason phrase that could become the body paragraphs.",
"Contains no hedging formula such as 'both pros and cons' or 'it depends'."
],
"commonFailure": "Arguing that helmets are safe (which nobody disputes) instead of whether the law should force adults to wear them.",
"band8": "I disagree: although helmets reduce head injuries, forcing adults to wear them discourages people from cycling at all, and the health cost of that outweighs the injuries prevented."
},
"tip": "The debatable word is 'compulsory'. Aim your thesis at it."
},
{
"id": "s1d2-1",
"stage": 1,
"day": 2,
"skill": "scope",
"kind": "mcq",
"prompt": "Some people believe that the only way to reduce traffic congestion in cities is to make public transport free. To what extent do you agree or disagree?",
"stem": "A student's thesis: 'I agree, because free public transport would persuade many drivers to leave their cars at home.' Why does this not answer the question?",
"options": [
{
"text": "It shows free transport would help, but the claim is that it is the ONLY way, and the thesis never addresses that.",
"correct": true,
"why": "Correct. You can believe free transport helps and still disagree, because congestion charges or better routes might also work. 'Only' is where the argument lives."
},
{
"text": "It should discuss both sides of the debate fairly before giving an opinion in the conclusion.",
"correct": false,
"why": "That is the 'discuss both views' instruction. 'To what extent' allows a one-sided position."
},
{
"text": "A thesis should state only the opinion; including a reason makes it too long for an introduction.",
"correct": false,
"why": "A reason in the thesis is good practice: it previews the body and makes the position clear."
},
{
"text": "It does not mention how much free public transport would cost.",
"correct": false,
"why": "Cost could be one argument, but leaving it out is not the failure. The thesis misses the qualifier."
}
],
"tip": "Circle absolute words (only, always, never, all). Agreeing with the topic is not agreeing with the claim."
},
{
"id": "s1d2-2",
"stage": 1,
"day": 2,
"skill": "scope",
"kind": "mcq",
"prompt": "Many young people in cities now live with their parents until their thirties. What are the causes of this? Is it a positive or negative development?",
"stem": "Which body paragraph topic sentence stays inside the scope of this question?",
"options": [
{
"text": "Across the world, families are becoming smaller, which is changing how households are organised.",
"correct": false,
"why": "Global family size is a neighbouring trend. It does not explain why young city adults stay at home."
},
{
"text": "The main cause is that city rents have risen far faster than starting salaries.",
"correct": true,
"why": "Correct. Right group (young people in cities), right part (a cause), specific mechanism."
},
{
"text": "Elderly people increasingly move in with their adult children so that they can receive daily care.",
"correct": false,
"why": "Reverses the direction: this is about older parents moving in, not young adults failing to move out."
},
{
"text": "In rural areas, young people often stay on the family farm to continue the business.",
"correct": false,
"why": "Wrong group. The prompt limits you to young people in cities."
}
],
"tip": "Underline the group and the place. Every topic sentence must be about that group in that place."
},
{
"id": "s1d2-3",
"stage": 1,
"day": 2,
"skill": "scope",
"kind": "multi",
"prompt": "Many people believe that social networking sites have had a huge negative impact on both individuals and society. To what extent do you agree?",
"stem": "Select every part the essay must address.",
"options": [
{
"text": "The impact on individuals.",
"correct": true,
"why": "Required: 'both individuals and society' names two targets."
},
{
"text": "The impact on society as a whole.",
"correct": true,
"why": "Required. Writers who discuss only personal mental health miss half the task."
},
{
"text": "How far you accept that the impact is huge AND negative.",
"correct": true,
"why": "Required: that is your position. You might accept 'negative' but reject 'huge'."
},
{
"text": "How governments should regulate social networking companies.",
"correct": false,
"why": "A solution. Not asked."
},
{
"text": "How social networking sites developed from early internet forums.",
"correct": false,
"why": "History is background, not an answer."
}
],
"tip": "'Both X and Y' in a prompt is two parts, not decoration."
},
{
"id": "s1d2-4",
"stage": 1,
"day": 2,
"skill": "thesis",
"kind": "mcq",
"prompt": "In some countries, supermarkets are replacing staffed checkouts with self-service machines. Do the advantages of this outweigh the disadvantages?",
"stem": "Which conclusion gives a clear, justified verdict on THIS question?",
"options": [
{
"text": "In conclusion, self-service machines have both advantages and disadvantages, and supermarkets must balance them carefully.",
"correct": false,
"why": "No verdict. 'Outweigh' asks you to say which side is heavier."
},
{
"text": "Overall, the loss of entry-level jobs and of help for elderly shoppers outweighs the shorter queues.",
"correct": true,
"why": "Correct. Names what is on each side of the scale and says which is heavier."
},
{
"text": "In conclusion, supermarkets should retrain their checkout staff for other roles so that nobody loses their job.",
"correct": false,
"why": "A recommendation, not a verdict on whether the advantages outweigh the disadvantages."
},
{
"text": "Overall, the advantages outweigh the disadvantages because technology always makes life easier.",
"correct": false,
"why": "It has a verdict, but the justification is a sweeping generalisation about technology, not about checkouts. An examiner reads it as unsupported."
}
],
"tip": "A verdict names the weights: X outweighs Y."
},
{
"id": "s1d2-5",
"stage": 1,
"day": 2,
"skill": "thesis",
"kind": "mcq",
"prompt": "Some people think that competition at school is always harmful to children. To what extent do you agree or disagree?",
"stem": "Which thesis engages with the word 'always'?",
"options": [
{
"text": "Competition at school is harmful because it causes stress, anxiety and a fear of failure that can follow children for years after they leave.",
"correct": false,
"why": "Proves at most that competition is sometimes harmful. To agree with 'always', you would need to show harm in every form of competition."
},
{
"text": "Competition has both advantages and disadvantages for children's development.",
"correct": false,
"why": "A hedge. No position on the claim."
},
{
"text": "I disagree: publicly ranking children by ability can harm them, but team competitions build effort and resilience, so harm is not inevitable.",
"correct": true,
"why": "Correct. Concedes where harm occurs and uses a counter-case to reject 'always'."
},
{
"text": "Schools should replace competitive activities with cooperative projects.",
"correct": false,
"why": "A recommendation, not a position on the claim."
}
],
"tip": "To reject 'always', one strong counter-case is enough. Name it."
},
{
"id": "s1d2-6",
"stage": 1,
"day": 2,
"skill": "scope",
"kind": "free",
"prompt": "In many countries, fewer people are buying their own homes and more are renting long term. Why is this? Is this a positive or negative development for society?",
"stem": "Write ONE sentence (not your opinion) stating exactly what this essay must answer, in your own words.",
"rubric": {
"ref": "freeWrite",
"task": "Scope restatement",
"maxSentences": 1,
"checks": [
"Names both tasks: explain the causes AND judge positive or negative.",
"Keeps the qualifiers 'long term' and 'for society' (not for individual renters).",
"Paraphrases rather than copying the prompt.",
"Does not slip in an opinion."
],
"commonFailure": "Dropping 'for society' and planning to judge renting from the renter's point of view only.",
"band8": "I must explain why long-term renting is replacing home ownership and judge whether that shift is good or bad for society as a whole, not just for renters."
},
"tip": "If you cannot restate the task in one sentence, you are not ready to plan."
},
{
"id": "s1d3-1",
"stage": 1,
"day": 3,
"skill": "thesis",
"kind": "mcq",
"prompt": "Some people believe that unpaid community service should be a compulsory part of high school programmes. Others think it should be voluntary. Discuss both views and give your opinion.",
"stem": "Which thesis answers every part of the question?",
"options": [
{
"text": "This essay will discuss both views on community service before reaching a conclusion.",
"correct": false,
"why": "An announcement, not a position. The opinion must be clear, and here it is postponed."
},
{
"text": "I believe community service is extremely valuable for teenagers because it develops empathy and teaches them how their local area actually works.",
"correct": false,
"why": "Answers a neighbouring question (is service valuable?). It never chooses between compulsory and voluntary."
},
{
"text": "While compulsion guarantees that every student contributes, I believe service should stay voluntary, since forced volunteering breeds resentment.",
"correct": true,
"why": "Correct. Acknowledges the first view, chooses a side on the actual choice, and gives a reason."
},
{
"text": "Compulsory service is beneficial for students and voluntary service is also beneficial for them, so in my view both approaches clearly have merit.",
"correct": false,
"why": "A hedge. 'Both have merit' gives no opinion."
}
],
"tip": "Find the actual choice in the prompt (compulsory vs voluntary) and pick one."
},
{
"id": "s1d3-2",
"stage": 1,
"day": 3,
"skill": "thesis",
"kind": "mcq",
"prompt": "Many workers today change careers several times during their lives. Why do people do this? Do you think it is better to stay in one career?",
"stem": "Which thesis answers BOTH questions?",
"options": [
{
"text": "People change careers for many reasons, including better pay, more flexibility and a desire to follow their personal interests.",
"correct": false,
"why": "Answers the first question only. 'Do you think...?' demands your view."
},
{
"text": "People switch careers mainly because industries change quickly, and staying in one is now riskier than moving.",
"correct": true,
"why": "Correct. One clause per question, each specific."
},
{
"text": "Staying in one career builds deep expertise, but changing careers also brings new and useful skills.",
"correct": false,
"why": "Ignores the first question and hedges the second."
},
{
"text": "I think changing careers is positive because it keeps workers motivated and engaged.",
"correct": false,
"why": "Misses the 'why' question, and answers 'is changing positive?' rather than 'is it better to stay?'."
}
],
"tip": "Two questions means two answers in the thesis. Check both are there before you write a word of the body."
},
{
"id": "s1d3-3",
"stage": 1,
"day": 3,
"skill": "thesis",
"kind": "mcq",
"prompt": "Some people argue that celebrities have a responsibility to act as role models for young people. To what extent do you agree or disagree?",
"stem": "Which thesis answers this question rather than a neighbouring one?",
"options": [
{
"text": "Celebrities have a strong influence on young people, which can be both positive and negative.",
"correct": false,
"why": "Describes influence. The claim is about responsibility."
},
{
"text": "I largely disagree: celebrities are famous for talent, not character, and holding them responsible lets parents off the hook.",
"correct": true,
"why": "Correct. Takes a position on whether they have a responsibility, with two reasons."
},
{
"text": "Young people should look for role models among their own families, teachers and coaches rather than among famous celebrities.",
"correct": false,
"why": "Answers 'who should be role models?', a different question."
},
{
"text": "I agree that celebrities often behave badly, which sets a poor example for their young fans.",
"correct": false,
"why": "Agrees with a different claim (that they behave badly). Bad behaviour does not settle whether they have a responsibility."
}
],
"tip": "Ask: is my thesis about the claim's key word (here, 'responsibility') or just the topic?"
},
{
"id": "s1d3-4",
"stage": 1,
"day": 3,
"skill": "thesis",
"kind": "order",
"prompt": "Some people think that governments should ban the advertising of fast food. To what extent do you agree or disagree?",
"stem": "Put these theses in order from MOST VAGUE (first) to MOST PRECISE (last).",
"options": [
{
"text": "Fast food is a big problem in modern society.",
"correct": false,
"why": "Most vague: no position on advertising at all."
},
{
"text": "There are both pros and cons of banning fast-food advertising.",
"correct": false,
"why": "On topic but a hedge: no position."
},
{
"text": "I agree that fast-food advertising should be banned because it is harmful.",
"correct": false,
"why": "A position, but 'harmful' is too vague to plan from."
},
{
"text": "I partly agree: adverts aimed at children should be banned, as they cannot judge persuasion, but a total ban for adults goes too far.",
"correct": false,
"why": "Most precise: the line is drawn and each side has a reason."
}
],
"answer": [
0,
1,
2,
3
],
"tip": "'Partly agree' is only precise if you say exactly where the line falls."
},
{
"id": "s1d3-5",
"stage": 1,
"day": 3,
"skill": "scope",
"kind": "mcq",
"prompt": "In many countries, people are now living longer than ever before. What problems does this cause for individuals and society? Suggest some measures that could reduce these problems.",
"stem": "Which part of the question does this introduction ignore?",
"passage": "Life expectancy has risen sharply in most countries over the last century. This essay will argue that longer lives place heavy pressure on pension systems and public hospitals, and that raising the retirement age is the fairest response.",
"options": [
{
"text": "Problems for individuals.",
"correct": true,
"why": "Correct. Pension systems and public hospitals are society-level burdens. Nothing covers individuals themselves, such as savings running out or more years lived in poor health."
},
{
"text": "Problems for society.",
"correct": false,
"why": "Covered: pension systems and public hospitals."
},
{
"text": "Measures to reduce the problems.",
"correct": false,
"why": "Covered: raising the retirement age."
},
{
"text": "The writer's opinion on whether longer lives are a good thing overall.",
"correct": false,
"why": "Not asked, so it cannot be ignored."
}
],
"tip": "Check the introduction against the prompt line by line, especially 'for X and Y' phrases."
},
{
"id": "s1d3-6",
"stage": 1,
"day": 3,
"skill": "thesis",
"kind": "free",
"prompt": "Many people now prefer to shop online rather than in local shops. What are the reasons for this? What effects does this have on local communities?",
"stem": "Write ONE sentence that previews your answer to both questions. No opinion is required.",
"rubric": {
"ref": "freeWrite",
"task": "Two-question overview",
"maxSentences": 1,
"checks": [
"Names at least one specific reason (not just 'convenience' alone).",
"Names at least one specific effect on LOCAL COMMUNITIES (high streets, local jobs, meeting places), not on shoppers or the national economy.",
"Answers both questions in one sentence without 'This essay will discuss'.",
"Does not add solutions."
],
"commonFailure": "Describing effects on shoppers (lower prices) when the prompt asks about local communities.",
"band8": "Shoppers are drawn online mainly by lower prices and home delivery, and the result for many towns is a high street of empty shops that no longer serves as a place where neighbours meet."
},
"tip": "'Effects on X' means X is the subject of your effect sentences."
},
{
"id": "s1d4-1",
"stage": 1,
"day": 4,
"skill": "thesis",
"kind": "mcq",
"prompt": "Some people believe that zoos are cruel and should be closed. To what extent do you agree or disagree?",
"stem": "Which ONE of these is a hedge an examiner would read as an unclear position?",
"options": [
{
"text": "I disagree: zoos that breed endangered species justify their existence, although those kept purely for entertainment should close.",
"correct": false,
"why": "Qualified, not hedged. The line between zoos that should stay and those that should close is clear."
},
{
"text": "Zoos have benefits and drawbacks, and whether they should close depends on various factors.",
"correct": true,
"why": "Correct. 'Various factors' are never named, so the reader cannot tell what the writer thinks."
},
{
"text": "I agree: no conservation benefit justifies confining intelligent animals, so zoos should be phased out.",
"correct": false,
"why": "Clear and arguable."
},
{
"text": "I largely agree that most zoos should close, except the few that run genuine breeding programmes.",
"correct": false,
"why": "Clear: an exception is stated precisely."
}
],
"tip": "Qualifying is fine. Hedging is refusing to say where the line is."
},
{
"id": "s1d4-2",
"stage": 1,
"day": 4,
"skill": "thesis",
"kind": "mcq",
"prompt": "Some people think that international sporting events such as the Olympics are a waste of money. To what extent do you agree or disagree?",
"stem": "Which revision turns this hedge into a precise position?",
"passage": "Student thesis: 'Hosting the Olympics has many advantages and disadvantages, so it can be a waste of money in some cases.'",
"options": [
{
"text": "Hosting the Olympics brings more advantages than disadvantages for most of the countries that win the right to host it, especially in tourism.",
"correct": false,
"why": "Still in advantages-and-disadvantages language and never addresses 'waste of money'."
},
{
"text": "The Olympics are a waste of money in some cases but not in others, depending on the country.",
"correct": false,
"why": "Still a hedge: 'some cases' are never defined."
},
{
"text": "I disagree, because the Olympics are watched by billions of people around the world.",
"correct": false,
"why": "Clear, but the reason (audience size) does not address money. Popularity is not value for money."
},
{
"text": "I largely agree: for most hosts, empty stadiums and debt outlast the tourism boost, though events using existing venues can pay off.",
"correct": true,
"why": "Correct. Clear extent, a money-based reason, and a defined exception."
}
],
"tip": "Your reason must speak the prompt's language: here, money."
},
{
"id": "s1d4-3",
"stage": 1,
"day": 4,
"skill": "thesis",
"kind": "mcq",
"prompt": "Some people believe that a four-day working week would benefit both employees and employers. To what extent do you agree or disagree?",
"stem": "Which thesis is precise AND covers the whole claim?",
"options": [
{
"text": "I agree, because a shorter week reduces burnout and gives workers more time with their families.",
"correct": false,
"why": "Covers employees only. The claim says 'both employees and employers'."
},
{
"text": "I mostly agree: a four-day week cuts burnout, and rested staff take fewer sick days, which offsets lost hours for most office employers.",
"correct": true,
"why": "Correct. A benefit for each group, a mechanism, and a limit ('most office employers')."
},
{
"text": "I agree that the four-day week is a positive trend that is spreading to many countries.",
"correct": false,
"why": "Popularity is not benefit. No reasons for either group."
},
{
"text": "A four-day week would clearly benefit employees, but whether it suits a particular business is something only employers themselves can decide.",
"correct": false,
"why": "Dodges the employer half of the claim."
}
],
"tip": "When a claim names two groups, your thesis must judge it for both."
},
{
"id": "s1d4-4",
"stage": 1,
"day": 4,
"skill": "thesis",
"kind": "multi",
"prompt": "Some people think that tourists should pay higher prices than local residents to visit museums and historical sites. To what extent do you agree or disagree?",
"stem": "Select EVERY thesis that is hedged.",
"options": [
{
"text": "There are reasonable arguments on both sides of this debate.",
"correct": true,
"why": "Hedge: no side chosen."
},
{
"text": "I agree, but only for sites funded by local taxes, since residents have already paid for them.",
"correct": false,
"why": "Not a hedge: a precise condition with a reason."
},
{
"text": "It is a complex issue, and the answer varies from country to country.",
"correct": true,
"why": "Hedge: 'complex' and 'varies' replace a position."
},
{
"text": "I disagree: pricing by nationality deters visitors and clashes with the idea that heritage belongs to everyone.",
"correct": false,
"why": "Not a hedge: clear position, two reasons."
},
{
"text": "To some extent I agree with this idea, as it has some benefits.",
"correct": true,
"why": "Hedge: 'to some extent' with no line drawn and 'some benefits' unnamed."
}
],
"tip": "Test: could a reader predict your two body paragraphs from the thesis? If not, it is hedged."
},
{
"id": "s1d4-5",
"stage": 1,
"day": 4,
"skill": "relevance",
"kind": "mcq",
"prompt": "Some people believe that the government should pay for the care of elderly people. Others think individuals should save for their own old age. Discuss both views and give your own opinion.",
"stem": "Which idea would DRIFT from the question if used as a body point?",
"options": [
{
"text": "Taxpayer-funded care protects people whose low wages made saving impossible.",
"correct": false,
"why": "Relevant: an argument for the government paying."
},
{
"text": "Compulsory superannuation in Australia shows individuals can be made to save.",
"correct": false,
"why": "Relevant: supports the individual-saving view."
},
{
"text": "Many elderly people in care homes feel lonely and rarely receive visitors.",
"correct": true,
"why": "Correct. Loneliness concerns the quality of care, not who pays for it. It would need an explicit funding link to belong."
},
{
"text": "If the state pays, people may save less and spend more while working.",
"correct": false,
"why": "Relevant: a cost of the government-pays view."
}
],
"tip": "Ask of every idea: does it help decide THE question (here, who pays)?"
},
{
"id": "s1d4-6",
"stage": 1,
"day": 4,
"skill": "thesis",
"kind": "free",
"prompt": "Some people think that newspapers and websites should not be allowed to publish details of celebrities' private lives. To what extent do you agree or disagree?",
"stem": "Rewrite this hedged thesis as ONE precise thesis sentence.",
"passage": "Student thesis: 'Publishing celebrities' private lives has both positive and negative sides, so it depends on the situation.'",
"rubric": {
"ref": "freeWrite",
"task": "Hedge to precise thesis",
"maxSentences": 1,
"checks": [
"States an explicit extent.",
"If partial, names the line (for example: public interest such as hypocrisy or crime versus mere curiosity).",
"Is about whether publishing should be ALLOWED (a restriction), not about whether celebrity gossip is good.",
"Contains a reason that could become a body paragraph."
],
"commonFailure": "Replacing 'it depends on the situation' with 'it depends on the case', which is the same hedge in new words.",
"band8": "I largely agree: the press should be barred from publishing celebrities' private lives unless the story exposes hypocrisy or wrongdoing that the public has a genuine interest in knowing."
},
"tip": "Turn 'it depends' into 'X, unless Y'."
},
{
"id": "s1d5-1",
"stage": 1,
"day": 5,
"skill": "relevance",
"kind": "mcq",
"prompt": "Some people believe that cities should ban private cars from their centres. To what extent do you agree or disagree?",
"stem": "Which sentence does not belong in this body paragraph?",
"passage": "(1) Banning private cars from city centres would make these areas far safer for pedestrians. (2) Without through traffic, streets can be redesigned with wider footpaths and protected crossings. (3) Electric cars are also becoming cheaper, which will reduce air pollution in the future. (4) Pontevedra in Spain, which removed most cars from its centre in 1999, has since recorded almost no traffic deaths there.",
"options": [
{
"text": "Sentence 1",
"correct": false,
"why": "The topic sentence: a clear claim about the ban."
},
{
"text": "Sentence 2",
"correct": false,
"why": "Develops the claim: explains HOW a ban makes streets safer."
},
{
"text": "Sentence 3",
"correct": true,
"why": "Correct. Cheaper electric cars and future pollution are a different topic, and if anything they weaken the case for a ban. Typical drift to an adjacent idea."
},
{
"text": "Sentence 4",
"correct": false,
"why": "Specific evidence for the safety claim."
}
],
"tip": "Every sentence must serve the topic sentence. 'Also' is often where drift begins."
},
{
"id": "s1d5-2",
"stage": 1,
"day": 5,
"skill": "relevance",
"kind": "mcq",
"prompt": "Some people think that the best way to reduce youth unemployment is to give companies tax incentives to hire young people. To what extent do you agree or disagree?",
"stem": "Where does this paragraph start to drift away from the question?",
"passage": "(1) Tax incentives can persuade firms to take on young workers they would otherwise see as too risky. (2) A subsidy lowers the cost of a trainee during the months when they are still learning and producing little. (3) However, many young people are unemployed because they lack practical skills that schools fail to teach. (4) Vocational courses are also popular with adults who want to change careers.",
"options": [
{
"text": "Sentence 2",
"correct": false,
"why": "Relevant: explains the mechanism of the incentive."
},
{
"text": "Sentence 3",
"correct": false,
"why": "Relevant pivot: another cause of unemployment challenges whether incentives are the BEST way. It needs a link back, but it is on task."
},
{
"text": "Sentence 4",
"correct": true,
"why": "Correct. Adult career-changers are not young unemployed people, and the sentence no longer helps judge tax incentives."
},
{
"text": "It does not drift.",
"correct": false,
"why": "Sentence 4 changes the group and the issue."
}
],
"tip": "Drift usually happens one sentence at a time: each sentence relates to the one before, but not to the question."
},
{
"id": "s1d5-3",
"stage": 1,
"day": 5,
"skill": "relevance",
"kind": "multi",
"prompt": "Many people believe that social media has made people less tolerant of opinions different from their own. To what extent do you agree or disagree?",
"stem": "Select every point that directly supports OR challenges the claim.",
"options": [
{
"text": "Recommendation algorithms show users more of what they already agree with.",
"correct": true,
"why": "Supports: a mechanism that narrows exposure to other views."
},
{
"text": "Heavy social media use is linked to poor sleep in teenagers.",
"correct": false,
"why": "Wellbeing, not tolerance. True but off-question."
},
{
"text": "Online anonymity makes insulting opponents cost-free.",
"correct": true,
"why": "Supports: explains hostile reactions to disagreement."
},
{
"text": "People were intolerant long before social media, as bitter newspaper feuds of the past show.",
"correct": true,
"why": "Challenges: suggests social media did not create the problem. Counter-arguments are relevant."
},
{
"text": "Social media companies earn most of their income from advertising.",
"correct": false,
"why": "A business fact. Only relevant if you show how ad revenue rewards outrage, and as written it does not."
}
],
"tip": "Relevant includes evidence AGAINST the claim. Off-topic means it helps neither side."
},
{
"id": "s1d5-4",
"stage": 1,
"day": 5,
"skill": "relevance",
"kind": "mcq",
"prompt": "Some people think that governments should spend money on space exploration. Others think this money should be spent on problems here on Earth. Discuss both views and give your own opinion.",
"stem": "Which sentence belongs in the paragraph arguing FOR government space spending?",
"options": [
{
"text": "Many children dream of becoming astronauts when they grow up.",
"correct": false,
"why": "Popularity of a dream does not justify public spending."
},
{
"text": "Climate change is causing more extreme weather around the world.",
"correct": false,
"why": "Belongs to the other view, and even there it needs a spending link."
},
{
"text": "Satellites developed by space agencies now underpin weather forecasts and disaster warnings.",
"correct": true,
"why": "Correct. Shows a concrete public return on space spending."
},
{
"text": "Private companies such as SpaceX now launch rockets far more cheaply than government agencies can.",
"correct": false,
"why": "This suggests governments need not spend. It answers 'who should fund space?', and in this paragraph it undermines the view."
}
],
"tip": "Check that the sentence pushes in the direction of THIS paragraph's view."
},
{
"id": "s1d5-5",
"stage": 1,
"day": 5,
"skill": "thesis",
"kind": "mcq",
"prompt": "Some people think that people should be allowed to keep wild animals such as snakes and parrots as pets. Others disagree. Discuss both views and give your own opinion.",
"stem": "Which thesis answers the question?",
"options": [
{
"text": "Wild animals are fascinating, and many people enjoy keeping and caring for them at home.",
"correct": false,
"why": "No position on whether it should be allowed."
},
{
"text": "Although owners argue that well-kept exotic pets can thrive, I believe the trade should be banned because it drives capture from the wild.",
"correct": true,
"why": "Correct. Acknowledges the other view and takes a clear side with a reason."
},
{
"text": "I believe dogs and cats make better pets than wild animals because they are easier to train.",
"correct": false,
"why": "Answers 'which pets are better?', a neighbouring question."
},
{
"text": "This essay will carefully examine both sides of the debate about keeping wild animals as pets before giving my own opinion on the issue in the conclusion.",
"correct": false,
"why": "An announcement with no opinion."
}
],
"tip": "Review: concede, then commit."
},
{
"id": "s1d5-6",
"stage": 1,
"day": 5,
"skill": "relevance",
"kind": "free",
"prompt": "In many countries, young people in cities are spending less time outdoors than previous generations did. What are the causes of this? What problems does it cause?",
"stem": "Write ONE topic sentence for the body paragraph on PROBLEMS.",
"rubric": {
"ref": "freeWrite",
"task": "In-scope topic sentence",
"maxSentences": 1,
"checks": [
"Names ONE specific problem, not 'health problems' in general.",
"The problem is caused by less outdoor time (not by screens or diet in general).",
"It is about young people in cities.",
"It is a problem, not a cause or a solution."
],
"commonFailure": "Writing about the dangers of social media, which is a cause of indoor time, not a problem resulting from it.",
"band8": "The clearest cost is to eyesight: children who rarely spend time in daylight are far more likely to become short-sighted, as rising myopia rates in East Asian cities show."
},
"tip": "A topic sentence names the specific point; the paragraph proves it."
},
{
"id": "s1d6-1",
"stage": 1,
"day": 6,
"skill": "development",
"kind": "mcq",
"prompt": "Some people think that charging drivers to enter city centres is the best way to improve air quality. To what extent do you agree?",
"stem": "Which step directly links the claim to the result?",
"passage": "Claim: A congestion charge improves air quality in the city centre. Because: ______. Result: so levels of traffic fumes on central streets fall.",
"options": [
{
"text": "Air pollution is a serious health risk in large cities, causing asthma, heart disease and thousands of early deaths every year.",
"correct": false,
"why": "Explains why pollution matters, not how the charge reduces it."
},
{
"text": "The charge makes many short car trips not worth paying for, so fewer vehicles enter the zone.",
"correct": true,
"why": "Correct. This is the mechanism: price, then behaviour, then fewer cars, then cleaner air."
},
{
"text": "Cities such as London and Stockholm have introduced congestion charges.",
"correct": false,
"why": "An instance of the policy existing, not a causal step."
},
{
"text": "Governments can spend the money raised on new bus routes and train lines.",
"correct": false,
"why": "Possibly true, but it needs two more steps (new routes, then fewer drivers) before it reaches the result. As stated it leaves a gap."
}
],
"tip": "A because-step answers HOW, not WHY IT MATTERS."
},
{
"id": "s1d6-2",
"stage": 1,
"day": 6,
"skill": "development",
"kind": "order",
"prompt": "Is the rise of remote work a positive or negative development?",
"stem": "Order these sentences into a causal chain that develops the topic sentence: 'Remote work can slow the development of junior staff.'",
"options": [
{
"text": "Junior staff learn much of their job informally, by watching how experienced colleagues handle problems.",
"correct": false,
"why": "Step 1: the premise (how juniors learn)."
},
{
"text": "When everyone works from home, these unplanned moments of observation largely disappear.",
"correct": false,
"why": "Step 2: what remote work removes ('these moments' points back to step 1)."
},
{
"text": "Juniors must then ask for help formally, which many hesitate to do for small questions.",
"correct": false,
"why": "Step 3: the behavioural consequence."
},
{
"text": "As a result, their mistakes go uncorrected for longer and they take more time to become competent.",
"correct": false,
"why": "Step 4: the outcome, which proves the topic sentence."
}
],
"answer": [
0,
1,
2,
3
],
"tip": "In a real chain, each sentence needs the one before it. Reference words (these, then, as a result) show the links."
},
{
"id": "s1d6-3",
"stage": 1,
"day": 6,
"skill": "development",
"kind": "mcq",
"prompt": "Some people believe that university students should pay the full cost of their studies. To what extent do you agree or disagree?",
"stem": "Claim: 'Full fees would discourage able students from poorer families.' Which sentence develops this claim?",
"options": [
{
"text": "This is because fees are very expensive and education is important, so the government should pay.",
"correct": false,
"why": "Assertion plus a jump to a conclusion. 'Fees are expensive' restates the claim; nothing explains the deterrence."
},
{
"text": "Families with no savings judge a degree by its upfront price, not its lifetime return, so a large fee deters them.",
"correct": true,
"why": "Correct. Explains WHY cost deters this group specifically."
},
{
"text": "Furthermore, poorer students already face many other disadvantages, such as weaker schools and less support at home.",
"correct": false,
"why": "Adds a new disadvantage instead of developing the one claimed."
},
{
"text": "For example, in many countries poor students cannot go to university.",
"correct": false,
"why": "A generalisation labelled as an example. No mechanism, no specific case."
}
],
"tip": "Development answers 'how, exactly?' for the claim you already made. A new point is not development."
},
{
"id": "s1d6-4",
"stage": 1,
"day": 6,
"skill": "development",
"kind": "mcq",
"prompt": "Some people think that schools should stop teaching handwriting because people now type almost everything. To what extent do you agree or disagree?",
"stem": "What is wrong with the development of this paragraph?",
"passage": "(1) Handwriting still deserves a place in primary schools. (2) Children today are surrounded by digital devices from a very young age. (3) Therefore, handwriting improves their memory and learning. (4) This shows that schools must continue to teach it.",
"options": [
{
"text": "Sentence 3 does not follow from Sentence 2: device use says nothing about handwriting and memory, so the key step is missing.",
"correct": true,
"why": "Correct. 'Therefore' signals a logical link that does not exist. The paragraph needs a step explaining HOW handwriting aids memory."
},
{
"text": "The only problem is that there is no example; adding one would fix it.",
"correct": false,
"why": "An example cannot repair a broken link. The reasoning gap comes first."
},
{
"text": "Sentence 1 should be moved to the end of the paragraph.",
"correct": false,
"why": "A topic sentence at the start is correct."
},
{
"text": "The paragraph disagrees with the prompt's claim, which means an examiner will treat the whole paragraph as irrelevant to the task.",
"correct": false,
"why": "Disagreeing is a legitimate position and fully relevant."
}
],
"tip": "Read each 'therefore' and 'so' literally. Does the sentence before really cause the one after?"
},
{
"id": "s1d6-5",
"stage": 1,
"day": 6,
"skill": "spelling",
"kind": "mcq",
"stem": "Which word in this sentence is misspelt?",
"passage": "The committee recommended separate accommodation for independant travellers, which was necessary.",
"options": [
{
"text": "committee",
"correct": false,
"why": "Correct spelling: double m, double t, double e."
},
{
"text": "accommodation",
"correct": false,
"why": "Correct spelling: double c and double m."
},
{
"text": "independant",
"correct": true,
"why": "Correct answer: it should be 'independent'. Memory hook: 'independENT', like 'dependENT' on no one."
},
{
"text": "necessary",
"correct": false,
"why": "Correct spelling: one collar (c), two sleeves (ss)."
}
],
"tip": "Your repeat offenders end in -ent/-ant and doubled letters. Slow down on those."
},
{
"id": "s1d6-6",
"stage": 1,
"day": 6,
"skill": "development",
"kind": "free",
"prompt": "Some people believe that governments should place a heavy tax on sugary drinks. To what extent do you agree or disagree?",
"stem": "Write a claim plus a because-chain (1 to 2 sentences) for your position. Show at least two linked steps. No example needed.",
"rubric": {
"ref": "freeWrite",
"task": "Claim + causal chain",
"maxSentences": 2,
"checks": [
"The claim is specific (who or what changes), not 'it is good for health'.",
"There are at least two steps, each following from the one before (A causes B, B causes C).",
"The final step returns to the claim or the question.",
"No step merely restates the claim in new words."
],
"commonFailure": "'A tax is good because sugar is unhealthy, so people will be healthier': one assertion, no mechanism.",
"band8": "A heavy levy works mainly through manufacturers rather than drinkers: when the tax rises with sugar content, high-sugar recipes become expensive to sell, so companies reformulate and consumers cut sugar without changing their habits."
},
"tip": "Write 'because' and 'so' at least once each, and make each one add a new step."
},
{
"id": "s1d7-1",
"stage": 1,
"day": 7,
"skill": "example",
"kind": "mcq",
"prompt": "Some people believe that the only way to reduce traffic congestion in cities is to make public transport free. To what extent do you agree or disagree?",
"stem": "Claim: 'Free public transport does not, on its own, persuade drivers to leave their cars.' Which example proves it?",
"options": [
{
"text": "Many people in Sydney still drive to work every day.",
"correct": false,
"why": "Shows car use, but Sydney's transport is not free, so it says nothing about the effect of free fares."
},
{
"text": "Making buses free costs a city a great deal in lost fare revenue every year, money that could have funded other services.",
"correct": false,
"why": "A different argument (cost). It does not show drivers' behaviour."
},
{
"text": "After Tallinn made buses free for residents in 2013, car traffic fell only slightly; many new riders had walked before.",
"correct": true,
"why": "Correct. A real case of free fares, and the outcome matches the claim exactly."
},
{
"text": "My friend prefers driving because buses are crowded.",
"correct": false,
"why": "One person's preference, and it is about crowding, not about free fares."
}
],
"tip": "A proving example contains the claim's cause AND the claim's effect."
},
{
"id": "s1d7-2",
"stage": 1,
"day": 7,
"skill": "example",
"kind": "mcq",
"prompt": "Some people think that public libraries are no longer necessary because so much information is available online. To what extent do you agree or disagree?",
"stem": "Claim: 'Public libraries remain valuable because they help people without internet access deal with government services that have moved online.' Which example proves it?",
"options": [
{
"text": "For example, libraries are very useful for many different kinds of people in society today.",
"correct": false,
"why": "A restatement, not an example."
},
{
"text": "For example, a pensioner without a computer can use a library terminal, with staff help, to lodge an online pension claim.",
"correct": true,
"why": "Correct. Specific person, specific service, and it shows the exact function the claim describes."
},
{
"text": "For example, the internet has transformed how people read and study.",
"correct": false,
"why": "About internet users generally, not people without access."
},
{
"text": "For example, Finland's public libraries are among the most visited in the world, and residents borrow more books per person than almost anywhere else.",
"correct": false,
"why": "Proves popularity, not the access function in the claim."
}
],
"tip": "Match the example to the claim's most specific words: here, 'without internet access' and 'government services'."
},
{
"id": "s1d7-3",
"stage": 1,
"day": 7,
"skill": "example",
"kind": "mcq",
"prompt": "Do the advantages of international tourism outweigh the disadvantages for developing countries?",
"stem": "Claim: 'Tourism can damage the very sites that attract visitors.' Which example proves it?",
"options": [
{
"text": "Venice receives many millions of visitors every year, far more than the small number of residents who still live there.",
"correct": false,
"why": "Proves popularity, not damage."
},
{
"text": "Thailand's Maya Bay was closed in 2018 after boats and crowds destroyed much of its coral.",
"correct": true,
"why": "Correct. The attraction itself was damaged by visitors, and closure shows the damage was serious."
},
{
"text": "Tourism provides jobs for millions of people in developing countries.",
"correct": false,
"why": "The opposite side of the argument."
},
{
"text": "Every famous site in the world has been ruined by tourists.",
"correct": false,
"why": "An exaggerated generalisation, not an example, and false."
}
],
"tip": "Popular is not the same as damaged. Check the example shows the claim's verb."
},
{
"id": "s1d7-4",
"stage": 1,
"day": 7,
"skill": "example",
"kind": "mcq",
"prompt": "Some people think that smartphones should be banned in schools. To what extent do you agree or disagree?",
"stem": "Claim: 'Banning smartphones in classrooms can improve students' results.' Which example best supports it?",
"options": [
{
"text": "Teenagers spend several hours a day on their phones on average.",
"correct": false,
"why": "Shows heavy use, not what happens to results when phones are banned."
},
{
"text": "Phones let students look up information instantly during lessons, and many teachers now build this into class activities.",
"correct": false,
"why": "Supports the opposite view."
},
{
"text": "France banned phones in schools in 2018.",
"correct": false,
"why": "Shows a ban exists, not that it improved anything."
},
{
"text": "A study of English schools that banned phones found modest gains in test scores, largest among low achievers.",
"correct": true,
"why": "Correct. It links the cause (ban) to the effect (results) the claim names."
}
],
"tip": "'X exists' or 'X is common' never proves 'X causes Y'."
},
{
"id": "s1d7-5",
"stage": 1,
"day": 7,
"skill": "development",
"kind": "mcq",
"prompt": "In many countries, the proportion of older people is steadily increasing. Does this trend have more positive or negative effects?",
"stem": "Which step completes the chain?",
"passage": "Claim: An ageing population puts pressure on public finances. Because: ______. Result: so governments must raise taxes, borrow, or cut services.",
"options": [
{
"text": "Older people often have valuable experience and skills that they can pass on to younger generations as mentors or volunteers.",
"correct": false,
"why": "True and positive, but not a step towards public finances."
},
{
"text": "A smaller share of working-age people pays income tax, while pension and healthcare spending rises.",
"correct": true,
"why": "Correct. Revenue falls and costs rise: that is exactly the pressure the result describes."
},
{
"text": "Japan has one of the oldest populations in the world.",
"correct": false,
"why": "An example of ageing, not the mechanism."
},
{
"text": "Many elderly people live alone and suffer from loneliness.",
"correct": false,
"why": "A social problem, not a fiscal one."
}
],
"tip": "Review: the missing step usually connects the claim's subject to the result's mechanism."
},
{
"id": "s1d7-6",
"stage": 1,
"day": 7,
"skill": "example",
"kind": "free",
"prompt": "Some people believe that cities should spend more on parks and trees than on new roads. To what extent do you agree or disagree?",
"stem": "Write ONE example sentence that proves this claim.",
"passage": "Claim: Shade from street trees protects residents' health during heatwaves.",
"rubric": {
"ref": "freeWrite",
"task": "Proving example",
"maxSentences": 1,
"checks": [
"Is specific: a named place, group or concrete scenario, not 'for example, many cities'.",
"Shows both parts of the claim: shade or trees AND heat-related health or safety.",
"Is plausible; avoids invented precise statistics (a concrete scenario is safer than a fake number).",
"Is one sentence."
],
"commonFailure": "'For example, trees are good for the environment and make cities beautiful': proves a different claim.",
"band8": "In western Sydney, where tree cover is sparse, playground surfaces can become hot enough to burn children's skin during heatwaves, while nearby tree-lined streets stay several degrees cooler."
},
"tip": "No real statistic? Use a specific scenario. Never invent a precise figure."
},
{
"id": "s1d8-1",
"stage": 1,
"day": 8,
"skill": "development",
"kind": "mcq",
"prompt": "Some people believe that technology has made people's lives more complicated rather than easier. To what extent do you agree or disagree?",
"stem": "Which topic sentence is specific enough to develop properly in one paragraph?",
"options": [
{
"text": "Technology has changed almost every part of daily life in modern society.",
"correct": false,
"why": "True of everything, so it proves nothing. Too big to develop in 100 words."
},
{
"text": "Banking apps have turned paying a bill into a thirty-second task.",
"correct": true,
"why": "Correct. One domain, one concrete change, directly about 'easier'."
},
{
"text": "Technology improves society in many important and wide-ranging ways.",
"correct": false,
"why": "Abstract and about 'society', not people's lives being easier or harder."
},
{
"text": "Life is much more complicated nowadays than in the past for many reasons.",
"correct": false,
"why": "Vague, and it never says technology is the reason."
}
],
"tip": "If a topic sentence could open an essay on ten different prompts, it is too big."
},
{
"id": "s1d8-2",
"stage": 1,
"day": 8,
"skill": "development",
"kind": "mcq",
"prompt": "Some people think that globalisation is destroying local cultures. To what extent do you agree or disagree?",
"stem": "Big idea: 'Globalisation harms local cultures.' Which is the best NEXT step down, towards something you can prove?",
"options": [
{
"text": "Cultures around the world are becoming more and more similar to each other.",
"correct": false,
"why": "Restates the big idea at the same level of abstraction."
},
{
"text": "When global streaming services dominate, local-language films lose audiences, so fewer are funded and made.",
"correct": true,
"why": "Correct. One cultural domain plus a mechanism: now there is something to prove."
},
{
"text": "Globalisation has economic, social and political effects.",
"correct": false,
"why": "Goes UP a level, wider, not down."
},
{
"text": "Many people, especially in older generations, are worried that traditional festivals and customs are slowly being lost.",
"correct": false,
"why": "Reports a feeling, not what is actually happening or why."
}
],
"tip": "Zoom ladder: big idea, then one domain, then one mechanism, then one case."
},
{
"id": "s1d8-3",
"stage": 1,
"day": 8,
"skill": "development",
"kind": "multi",
"prompt": "Some people believe that governments should spend more money on preventing illness than on treating it. To what extent do you agree or disagree?",
"stem": "Select every idea specific enough to build a body paragraph on.",
"options": [
{
"text": "Prevention is better than cure.",
"correct": false,
"why": "A proverb. It is the claim itself, not a reason for it."
},
{
"text": "Vaccination programmes cost little per person but avoid expensive hospital stays.",
"correct": true,
"why": "Specific: names a measure and a mechanism (cost per person versus hospital cost)."
},
{
"text": "Health is very important for every country.",
"correct": false,
"why": "A truism with no argument."
},
{
"text": "Quit-smoking services cut cancer cases decades later, so the savings arrive long after the spending, which makes them politically hard.",
"correct": true,
"why": "Specific: a measure, an effect, and a realistic complication that makes for a strong concession."
},
{
"text": "Treating sick people is also necessary.",
"correct": false,
"why": "On topic, but too vague to develop. A usable version: patients who are already ill cannot be refused care, so treatment budgets cannot simply be cut."
}
],
"tip": "Specific ideas have a WHO or a WHAT you could point at."
},
{
"id": "s1d8-4",
"stage": 1,
"day": 8,
"skill": "development",
"kind": "mcq",
"prompt": "Some people think that the fashion industry should be more strictly regulated. To what extent do you agree or disagree?",
"stem": "Which rewrite makes this abstract claim concrete WITHOUT changing its meaning?",
"passage": "Abstract claim: 'Fast fashion has negative consequences for the environment.'",
"options": [
{
"text": "Fast fashion has many bad effects on our planet and on its precious natural resources.",
"correct": false,
"why": "Synonyms only. Still abstract."
},
{
"text": "Fashion brands such as Zara and H&M open hundreds of new stores around the world every year to keep up with demand.",
"correct": false,
"why": "Concrete, but about business growth, not the environment."
},
{
"text": "Because cheap clothes are worn only a few times, millions of tonnes of textiles end up in landfill each year.",
"correct": true,
"why": "Correct. Same claim, now with a specific mechanism and a visible consequence."
},
{
"text": "The environment is being damaged by many industries, including fashion.",
"correct": false,
"why": "Even more abstract: the claim has been widened."
}
],
"tip": "Concrete means you can picture it: an object, a place, a quantity, a process."
},
{
"id": "s1d8-5",
"stage": 1,
"day": 8,
"skill": "relevance",
"kind": "mcq",
"prompt": "In many countries, rural areas are losing their young people to the cities. What problems does this cause for rural communities, and how can they be solved?",
"stem": "Which solution actually addresses a problem for RURAL communities?",
"options": [
{
"text": "Building more affordable housing in cities so young migrants can settle more easily.",
"correct": false,
"why": "Helps the migrants in cities, not the communities they left."
},
{
"text": "Opening regional university campuses so young people can study without leaving.",
"correct": true,
"why": "Correct. Removes a main reason to leave, so the community keeps its young people."
},
{
"text": "Encouraging older rural residents to follow their children to the cities.",
"correct": false,
"why": "Speeds up depopulation instead of solving the community's problems."
},
{
"text": "Raising awareness of the problem through social media campaigns.",
"correct": false,
"why": "Vague; awareness changes no incentive to leave."
}
],
"tip": "Review: a solution must solve the problem for the group the prompt names."
},
{
"id": "s1d8-6",
"stage": 1,
"day": 8,
"skill": "development",
"kind": "free",
"prompt": "Some people think that the move towards cashless payments is a positive development. Others think it causes serious problems. Discuss both views and give your own opinion.",
"stem": "Write ONE sentence with a SPECIFIC idea for each view (two clauses). Each must name who is affected and how.",
"rubric": {
"ref": "freeWrite",
"task": "Two specific ideas",
"maxSentences": 1,
"checks": [
"Contains one idea for each view.",
"Each idea names a specific group (for example small traders, elderly people, people without bank accounts), not 'people' or 'society'.",
"Each idea gives a concrete mechanism, not 'convenient' or 'security risks' alone.",
"Grammatically one sentence with a clear contrast."
],
"commonFailure": "'Cashless payments are convenient but they have security issues': two labels with no group and no mechanism.",
"band8": "Tap-and-go lets market stallholders take payments without carrying a cash float, yet it shuts out elderly people who cannot use apps once local bank branches and ATMs close."
},
"tip": "Under time pressure, ask: WHO exactly? Doing WHAT differently?"
},
{
"id": "s1d9-1",
"stage": 1,
"day": 9,
"skill": "cohesion",
"kind": "mcq",
"prompt": "Is the rise of remote work a positive or negative development?",
"stem": "'Moreover' misrepresents the logic here. Which replacement shows the real relationship?",
"passage": "Remote work saves employees the cost of commuting. Moreover, it can leave junior staff isolated and slow to learn.",
"options": [
{
"text": "Furthermore,",
"correct": false,
"why": "Still addition. The second sentence is a drawback, not a further benefit."
},
{
"text": "As a result,",
"correct": false,
"why": "Isolation is not caused by saving on commuting costs."
},
{
"text": "However,",
"correct": true,
"why": "Correct. A benefit followed by a drawback is a contrast."
},
{
"text": "For example,",
"correct": false,
"why": "The second sentence is not an instance of the first."
}
],
"tip": "Choose the linker AFTER deciding the relationship: addition, contrast, cause, result, example."
},
{
"id": "s1d9-2",
"stage": 1,
"day": 9,
"skill": "cohesion",
"kind": "mcq",
"prompt": "Some people think that governments should invest more in cycling infrastructure than in roads. To what extent do you agree or disagree?",
"stem": "Which second sentence links to the first most naturally, at Band 8 level?",
"passage": "Many cities have converted car lanes into protected cycle lanes.",
"options": [
{
"text": "Moreover, the number of cyclists in these cities has increased.",
"correct": false,
"why": "'Moreover' signals addition, but this is a consequence. A mechanical linker."
},
{
"text": "Firstly, cycling has become more popular.",
"correct": false,
"why": "'Firstly' starts a list; there is no list, and the relationship is wrong."
},
{
"text": "In addition to this, there are now many more cyclists on the roads of these cities than there were before.",
"correct": false,
"why": "A wordy additive phrase that misstates a cause-and-effect link."
},
{
"text": "Where these lanes have been built, cycling rates have typically risen sharply.",
"correct": true,
"why": "Correct. 'These lanes' carries the link through reference; no template word is needed."
}
],
"tip": "Band 8 cohesion often comes from reference words (this, these, such) and sentence structure, not linkers."
},
{
"id": "s1d9-3",
"stage": 1,
"day": 9,
"skill": "cohesion",
"kind": "mcq",
"prompt": "Some people think that governments should invest more in public transport. To what extent do you agree or disagree?",
"stem": "What would an examiner identify as the main Coherence and Cohesion problem?",
"passage": "Firstly, public transport reduces pollution. Moreover, it reduces traffic. Furthermore, it is cheaper. In addition, it is good for health. In conclusion, governments should invest in it.",
"options": [
{
"text": "The linkers are fine; the only weakness is that the ideas have no examples.",
"correct": false,
"why": "The linkers are the most visible problem. Mechanical, stacked cohesive devices are exactly what separates Band 7 from 8."
},
{
"text": "Linkers stack separate points mechanically, with no development between them.",
"correct": true,
"why": "Correct. Each sentence is a new claim with a label on front. Cohesion is applied, not built."
},
{
"text": "'Moreover' and 'Furthermore' have different meanings, so one of them is used incorrectly in this paragraph.",
"correct": false,
"why": "Both are additive. Neither is wrong in meaning; the problem is overuse and the list structure."
},
{
"text": "It should use 'Additionally' instead of 'In addition' to sound more academic.",
"correct": false,
"why": "Swapping one template word for another fixes nothing."
}
],
"tip": "Four linkers in five sentences is a template signature. One developed point beats four labelled ones."
},
{
"id": "s1d9-4",
"stage": 1,
"day": 9,
"skill": "cohesion",
"kind": "mcq",
"stem": "Which rewrite has the best cohesion?",
"passage": "Governments should tax sugary drinks. Sugary drinks are a major source of sugar in children's diets. When sugary drinks become more expensive, families buy fewer sugary drinks.",
"options": [
{
"text": "Governments should tax sugary drinks, which are a major source of sugar in children's diets; when they cost more, families buy fewer.",
"correct": true,
"why": "Correct. A relative clause and a clear pronoun remove the repetition without losing the meaning."
},
{
"text": "Governments should tax sugary drinks. Moreover, sugary drinks are a major source of sugar. Therefore, when sugary drinks cost more, families buy fewer sugary drinks.",
"correct": false,
"why": "Adds linkers but keeps every repetition, and drops 'children's diets'."
},
{
"text": "Governments should tax them. They are a major source of it in children's diets. When they cost more, families buy fewer of them.",
"correct": false,
"why": "Pronouns with no clear referent: the first 'them' and 'it' point at nothing."
},
{
"text": "Governments should tax sugary drinks. Soft beverages are a major source of sucrose in juveniles' diets. When fizzy products become pricier, households purchase fewer such commodities.",
"correct": false,
"why": "Forced synonyms. 'Sucrose', 'juveniles' and 'commodities' shift the meaning and read as unnatural, which hurts Lexical Resource."
}
],
"tip": "Fix repetition with structure and reference first; use synonyms only when they are exact."
},
{
"id": "s1d9-5",
"stage": 1,
"day": 9,
"skill": "lexis",
"kind": "mcq",
"prompt": "Some people think that online medical consultations will soon replace visits to the doctor. To what extent do you agree or disagree?",
"stem": "Which opening sentence does the most work for this prompt?",
"options": [
{
"text": "In today's modern world, technology is playing an increasingly significant and influential role in almost every aspect of the field of healthcare.",
"correct": false,
"why": "The memorised 'technology plays an important role' opening with bigger words. Generic and fits any prompt."
},
{
"text": "Since the pandemic, many patients have seen a GP by video for minor complaints, raising the question of whether clinic visits will last.",
"correct": true,
"why": "Correct. A specific, topical observation that leads straight to the question."
},
{
"text": "It is a well-known fact that health is wealth, and doctors are very important.",
"correct": false,
"why": "A cliché with no link to online consultations."
},
{
"text": "According to some people, online medical consultations will soon replace visits to the doctor.",
"correct": false,
"why": "Copied from the prompt. Copied wording earns nothing and shows no lexical range."
}
],
"tip": "If your first sentence would fit another essay, delete it."
},
{
"id": "s1d9-6",
"stage": 1,
"day": 9,
"skill": "cohesion",
"kind": "free",
"prompt": "Do the advantages of tourism outweigh the disadvantages for developing countries?",
"stem": "Rewrite these two sentences as one or two sentences that make the relationship explicit WITHOUT 'Firstly', 'Moreover', or 'In addition'.",
"passage": "Firstly, tourism creates jobs. Moreover, tourism can damage the environment.",
"rubric": {
"ref": "freeWrite",
"task": "Precise cohesion",
"maxSentences": 2,
"checks": [
"Shows the real relationship (contrast or concession), not addition.",
"Uses structure or reference (although, while, the same, this) rather than a bolted-on linker.",
"Makes at least one idea more specific than 'jobs' or 'the environment'.",
"Uses no template linker (Firstly, Moreover, Furthermore, In addition)."
],
"commonFailure": "Swapping 'Moreover' for 'On the other hand' and leaving both ideas generic.",
"band8": "Although tourism brings hotel and guiding jobs to coastal villages, the same visitors strain the reefs and water supplies on which those jobs depend."
},
"tip": "Look for a link IN the content (the same visitors, those jobs). That is cohesion an examiner rewards."
},
{
"id": "s1d10-1",
"stage": 1,
"day": 10,
"skill": "lexis",
"kind": "mcq",
"stem": "Which verb is most precise?",
"passage": "Congestion charges ______ drivers from making short trips into the city centre.",
"options": [
{
"text": "stop",
"correct": false,
"why": "Overstates it. A charge does not stop trips; it makes them less attractive."
},
{
"text": "affect",
"correct": false,
"why": "Too vague: affect in what direction?"
},
{
"text": "deter",
"correct": true,
"why": "Correct. Discourages without preventing, which is exactly what a price does."
},
{
"text": "prohibit",
"correct": false,
"why": "Factually wrong. A charge is not a ban."
}
],
"tip": "Precision often means choosing the verb that is exactly as strong as the facts."
},
{
"id": "s1d10-2",
"stage": 1,
"day": 10,
"skill": "lexis",
"kind": "mcq",
"stem": "Which sentence contains a collocation error an examiner would penalise?",
"options": [
{
"text": "Governments must take measures to tackle rising obesity.",
"correct": false,
"why": "Natural: 'take measures', 'tackle obesity'."
},
{
"text": "This policy would make a significant contribution to reducing waste.",
"correct": false,
"why": "Natural: 'make a contribution to'."
},
{
"text": "Schools should do more efforts to raise awareness of mental health.",
"correct": true,
"why": "Correct. We 'make efforts', or 'do more', but not 'do efforts'."
},
{
"text": "Parents should pay closer attention to what their children watch.",
"correct": false,
"why": "Natural: 'pay attention'."
}
],
"tip": "Native fluency can hide collocation slips in formal writing. Check verb plus noun pairs."
},
{
"id": "s1d10-3",
"stage": 1,
"day": 10,
"skill": "scope",
"kind": "mcq",
"prompt": "Some people believe that unemployed people should be required to do community work in order to receive government benefits. To what extent do you agree or disagree?",
"stem": "Which body topic sentence answers this question rather than a neighbouring one?",
"options": [
{
"text": "Unemployment benefits in many countries are already too low for people to live on comfortably, especially in expensive cities.",
"correct": false,
"why": "About benefit levels, not the work requirement."
},
{
"text": "Community work such as cleaning parks benefits the whole of society.",
"correct": false,
"why": "Argues community work is good. The question is whether it should be a CONDITION of benefits for unemployed people."
},
{
"text": "The main cause of unemployment is a lack of skills, not laziness.",
"correct": false,
"why": "About the cause of unemployment, a neighbouring question."
},
{
"text": "A work requirement keeps claimants in a daily routine, which eases their return to paid jobs.",
"correct": true,
"why": "Correct. Argues for the condition itself, with a mechanism."
}
],
"tip": "Review: the debatable part is usually the condition ('in order to', 'only if', 'required')."
},
{
"id": "s1d10-4",
"stage": 1,
"day": 10,
"skill": "development",
"kind": "mcq",
"prompt": "Some people think that it is more important for governments to spend money on roads than on railways. To what extent do you agree or disagree?",
"stem": "Which paragraph plan has a precise claim AND a real causal chain?",
"options": [
{
"text": "Claim: railways are better. Because: trains are good for the environment. Example: Japan.",
"correct": false,
"why": "Vague claim, one-step assertion, one-word example."
},
{
"text": "Claim: for freight between cities, rail beats roads. Because: one train replaces dozens of trucks, so road wear and emissions fall.",
"correct": true,
"why": "Correct. Narrowed claim (freight between cities), a mechanism with two linked steps."
},
{
"text": "Claim: roads and railways are both important for a modern economy. Because: people and businesses use both every day.",
"correct": false,
"why": "A hedge with a circular reason."
},
{
"text": "Claim: governments waste money on many large projects. Because: they are inefficient. Example: the Sydney Opera House went far over budget.",
"correct": false,
"why": "Drifts to government waste in general. A real example, but irrelevant to roads versus rail."
}
],
"tip": "Review: narrow the claim, then chain it."
},
{
"id": "s1d10-5",
"stage": 1,
"day": 10,
"skill": "spelling",
"kind": "mcq",
"stem": "Which sentence has no spelling mistakes?",
"options": [
{
"text": "The arguement for surveillance is especially strong.",
"correct": false,
"why": "'argument' drops the e of 'argue'."
},
{
"text": "The argument for surveilance is especially strong.",
"correct": false,
"why": "'surveillance' has double l."
},
{
"text": "The argument for surveillance is especially strong.",
"correct": true,
"why": "Correct throughout."
},
{
"text": "The argument for surveillance is expecially strong.",
"correct": false,
"why": "'especially' starts with esp-, not exp-."
}
],
"tip": "Proofread for your own error patterns, not generally. Two minutes at the end is enough."
},
{
"id": "s1d10-6",
"stage": 1,
"day": 10,
"skill": "thesis",
"kind": "free",
"prompt": "Some people say that the main environmental problem of our time is the loss of particular species of plants and animals. Others say that there are more important environmental problems. Discuss both views and give your own opinion.",
"stem": "Write ONE thesis sentence that answers every part.",
"rubric": {
"ref": "freeWrite",
"task": "Full-scope thesis",
"maxSentences": 1,
"checks": [
"Acknowledges both views.",
"Takes a side on which problem is MAIN (it ranks, rather than saying both are important).",
"If choosing 'other problems', names one specifically.",
"Gives a reason, with no template phrasing."
],
"commonFailure": "'Both species loss and other problems such as pollution are serious and must be addressed', which ranks nothing.",
"band8": "Although species loss is uniquely irreversible, I believe climate change is the more fundamental problem, since it is now one of the main drivers of extinction itself."
},
"tip": "Final check: every part, the qualifier, a ranking, a reason."
},
{
"id": "s2-001",
"stage": 2,
"day": 11,
"skill": "development",
"kind": "mcq",
"prompt": "Some people believe that the main purpose of prisons should be to punish criminals. Others think prisons should focus on rehabilitating them. Discuss both views and give your own opinion.",
"stem": "This is the writer's paragraph on the rehabilitation view. Which diagnosis would an examiner agree with?",
"passage": "(1) Rehabilitation is the more effective goal because most prisoners will eventually be released. (2) Education and job training in prison give inmates a way to earn a living legally once they are free. (3) Moreover, prisons are very expensive for taxpayers, costing billions every year. (4) Many countries are also building more prisons because their populations are growing. (5) For example, Norway has a low reoffending rate. (6) Therefore, rehabilitation is better.",
"options": [
{
"text": "Strong Task Response: the claim is clear and the Norway example is well chosen; the only weakness is the slightly mechanical 'Moreover' in Sentence 3.",
"correct": false,
"why": "Overrates it. Norway's rate is stated but never linked to training programmes, and Sentences 3 and 4 add nothing to the rehabilitation argument."
},
{
"text": "S1 to S2 starts a real chain, but S3 and S4 drift to cost and prison building, S5 gives an outcome with no link to training, and S6 only restates S1.",
"correct": true,
"why": "Correct. The cost point could support rehabilitation only if it said rehabilitation cuts reoffending and therefore future prison costs. As written, development stalls after S2."
},
{
"text": "The paragraph is off-task because a prisons essay must focus on punishment first.",
"correct": false,
"why": "'Discuss both views' requires a paragraph on rehabilitation; this is it."
},
{
"text": "The paragraph's only real problem is the missing statistic in S5; adding Norway's exact reoffending rate would be enough to lift it to Band 8 for Task Response.",
"correct": false,
"why": "A number does not repair the drift in S3 and S4 or the missing link between training and reoffending."
}
],
"tip": "Diagnose in order: does each sentence serve the claim, does the chain hold, does the example prove the claim?"
},
{
"id": "s2-002",
"stage": 2,
"day": 12,
"skill": "cohesion",
"kind": "order",
"prompt": "Some people think that households should pay much more for water in order to reduce waste. To what extent do you agree or disagree?",
"stem": "Reorder the scrambled sentences into a coherent body paragraph. Use the reference words to find the links.",
"options": [
{
"text": "Charging more for household water above a basic allowance is the most direct way to curb waste.",
"correct": false,
"why": "Topic sentence: the claim."
},
{
"text": "At current prices, water is so cheap that few households notice what a long shower or a leaking tap costs them.",
"correct": false,
"why": "The problem the claim responds to."
},
{
"text": "A tiered tariff, with a low price for essential use and a much higher one beyond it, makes that cost visible.",
"correct": false,
"why": "'That cost' points back to the hidden cost in the previous sentence."
},
{
"text": "Faced with larger bills, households fix leaks and change habits, while poorer families' basic needs stay affordable.",
"correct": false,
"why": "The behavioural result, plus a pre-emptive answer to the fairness objection."
},
{
"text": "Under such a scheme, a family that waters a large garden daily in summer would see its bill rise sharply, while a pensioner living alone would pay almost nothing extra.",
"correct": false,
"why": "'Such a scheme' refers to the tiered tariff: a concrete scenario proving the claim."
},
{
"text": "Price, in other words, changes behaviour in a way that appeals to conscience rarely do.",
"correct": false,
"why": "Closing sentence that ties the paragraph back to the thesis."
}
],
"answer": [
0,
1,
2,
3,
4,
5
],
"tip": "Reference words (that, such, these) are the hinges of a Band 8 paragraph. If your paragraph could be reordered freely, it has no chain."
},
{
"id": "s2-003",
"stage": 2,
"day": 13,
"skill": "thesis",
"kind": "free",
"prompt": "Some people believe that it is the responsibility of large companies to provide childcare for their employees' children. To what extent do you agree or disagree?",
"stem": "Write a full plan: thesis, two topic sentences, and for each body a two-step because-chain and one proving example. Notes are fine; the AI judges it with the plan rubric.",
"rubric": {
"ref": "plan",
"traps": [
"'Responsibility' is not the same as 'would be beneficial'. A plan that only lists benefits of workplace childcare answers a neighbouring question.",
"'Large companies' excludes small businesses; arguing that childcare would bankrupt small firms is off-scope unless used to explain why size matters.",
"Drifting to whether governments should fund childcare instead, without tying it back to whether it is the companies' responsibility."
],
"band8": "Thesis: I disagree that it is their responsibility, though it is often in their interest. Body 1: childcare is a public good (it raises workforce participation across the economy), so the state, not individual employers, owes it; chain: if firms are responsible, provision depends on where a parent happens to work, so the cleaners and contractors who need it most are excluded. Example: outsourced cleaning staff in a bank's building do not get the bank's creche. Body 2: concession: large firms that offer it gain retention, so many will choose to; chain: replacing a skilled employee costs months of salary, so on-site childcare can pay for itself, but a commercial choice is not a duty."
},
"tip": "Before planning, name the trap in the prompt in five words or fewer."
},
{
"id": "s3-001",
"stage": 3,
"day": 26,
"skill": "thesis",
"kind": "free",
"prompt": "Some people believe that the best way to reduce crime is to give longer prison sentences. Others, however, believe there are better alternative ways of reducing crime. Discuss both views and give your own opinion.",
"stem": "Timed essay: 40 minutes, 250 to 300 words. Plan for 5 minutes, proofread for 3.",
"rubric": {
"ref": "essay",
"minutes": 40,
"minWords": 250,
"maxWords": 300,
"traps": [
"'Best way' makes it a ranking: the opinion must say whether longer sentences are the best way, not merely whether they work.",
"The second view is 'better alternatives', so at least one alternative must be named and explained, not just 'prison does not work'."
]
},
"tip": "Your one fix from yesterday is the first thing you check when you proofread."
},
{
"id": "s3-002",
"stage": 3,
"day": 27,
"skill": "scope",
"kind": "free",
"prompt": "In many countries, more people are choosing to live in very small apartments in city centres rather than larger homes in the suburbs. Why is this happening? Is it a positive or negative development for cities?",
"stem": "Timed essay: 40 minutes, 250 to 300 words. Plan for 5 minutes, proofread for 3.",
"rubric": {
"ref": "essay",
"minutes": 40,
"minWords": 250,
"maxWords": 300,
"traps": [
"The verdict is for CITIES (transport, services, density, the city centre economy), not for the residents' quality of life.",
"Both questions need answers; the causes paragraph must explain the choice, not describe small apartments."
]
},
"tip": "Underline 'for cities' before you plan."
}
]
};
