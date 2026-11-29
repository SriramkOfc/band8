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
"id": "s2d11-1",
"stage": 2,
"day": 11,
"skill": "development",
"kind": "mcq",
"prompt": "Some people think that all secondary school students should be required to take cooking lessons. To what extent do you agree or disagree?",
"stem": "This is the writer's first body paragraph. Which diagnosis would an examiner agree with?",
"passage": "(1) Compulsory cooking lessons would improve young people's long-term health. (2) Teenagers who can cook a few cheap meals depend less on takeaway food once they leave home. (3) Takeaway food is often high in salt and fat. (4) Famous chefs such as Jamie Oliver have campaigned for better food in British schools. (5) In addition, cooking is an enjoyable hobby that many people find relaxing. (6) For these reasons, cooking should be taught in every school.",
"options": [
{
"text": "Well developed: S2 and S3 form a chain from cooking skill to diet, and the Jamie Oliver example in S4 adds authority. The only weakness is the mechanical 'In addition' in S5.",
"correct": false,
"why": "Overrates it. S4 proves that a campaign happened, not that lessons change what teenagers eat, and S5 has nothing to do with health. Fixing the linker leaves both problems."
},
{
"text": "S2 and S3 start a chain but stop before reaching health; S4 proves only that a campaign existed, S5 drifts to enjoyment, and S6 restates S1.",
"correct": true,
"why": "Correct. The missing step is the outcome: fewer takeaways, so less salt and fat, so a lower risk of weight gain and heart disease later. S4 needs to show lessons changing diets, and S5 should go."
},
{
"text": "The paragraph is off-topic: the prompt is about education, so health arguments belong in a different essay.",
"correct": false,
"why": "Health is a legitimate reason for making a subject compulsory. The problem is that the health argument is never completed, not that it is the wrong argument."
},
{
"text": "The only real fault is S6, which is too short to conclude a paragraph; a fuller summary sentence would lift Task Response to Band 8.",
"correct": false,
"why": "A longer restatement adds no development. Examiners reward the chain and the support, and S6 is the least of this paragraph's problems."
}
],
"tip": "Ask of each sentence: does it move the argument one step closer to the claim in S1?"
},
{
"id": "s2d11-2",
"stage": 2,
"day": 11,
"skill": "cohesion",
"kind": "order",
"prompt": "Many employers now use software to monitor their staff's computer activity. Is this a positive or negative development?",
"stem": "Reorder the scrambled sentences into a coherent body paragraph. Use the reference words to find the links.",
"options": [
{
"text": "Monitoring staff computers tends to damage the very productivity it is meant to protect.",
"correct": false,
"why": "Topic sentence: the claim and the writer's verdict."
},
{
"text": "Employees who know every keystroke is logged quickly learn that looking busy is what gets measured.",
"correct": false,
"why": "The first step: what monitoring teaches employees."
},
{
"text": "They therefore favour tasks that generate visible activity, such as answering trivial emails at once, and postpone the slow thinking that difficult problems require.",
"correct": false,
"why": "'They' refers back to the employees in the previous sentence; 'therefore' marks the consequence."
},
{
"text": "A software developer who spends an afternoon sketching a design on paper, for instance, would appear on such a tool as two hours idle.",
"correct": false,
"why": "Illustrates the 'slow thinking' just mentioned; 'such a tool' points back to the monitoring software."
},
{
"text": "Faced with that record, she is likely to abandon the sketch for work that registers on screen.",
"correct": false,
"why": "'That record' and 'she' only make sense after the developer and the two idle hours."
},
{
"text": "Monitoring, in other words, rewards the appearance of effort rather than its substance.",
"correct": false,
"why": "Closing sentence that generalises the example back to the claim."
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
"tip": "Phrases like 'that record' must point back to something already said: use them to rebuild the chain."
},
{
"id": "s2d11-3",
"stage": 2,
"day": 11,
"skill": "scope",
"kind": "mcq",
"prompt": "In many countries, more people are continuing to work after the official retirement age. Is this a positive or negative development for younger workers?",
"stem": "Which pair of topic sentences answers the exact question asked, with two distinct points?",
"options": [
{
"text": "Older people who keep working stay healthier and more socially connected. / They also have more money to support themselves in old age.",
"correct": false,
"why": "Both sentences are about the older workers themselves. The question asks about the effect on younger workers, so this pair answers a neighbouring question."
},
{
"text": "Working longer benefits the economy as a whole because it increases tax revenue and reduces the pressure on pension systems in countries with ageing populations. / A larger, more experienced workforce also helps businesses grow faster and compete more successfully in export markets.",
"correct": false,
"why": "This is the effect on the economy. It could reach younger workers only if it argued, for example, that lighter pension costs mean lower taxes on their wages, and it does not."
},
{
"text": "Younger workers can learn a great deal from experienced colleagues. / Mentoring by older staff also helps younger employees develop their skills faster.",
"correct": false,
"why": "On scope, but the second sentence repeats the first, so the plan has one idea and nothing for a second paragraph to do."
},
{
"text": "Older colleagues who stay on pass on skills that would otherwise leave the workplace with them. / Where the number of senior posts is fixed, however, every person who stays on delays a promotion that a younger worker is waiting for.",
"correct": true,
"why": "Correct. Both sentences are about younger workers, they make different points (skills gained, promotions delayed), and the essay can weigh one against the other to reach a verdict."
}
],
"tip": "Underline the 'for whom' in the prompt and check that every topic sentence names that group."
},
{
"id": "s2d11-4",
"stage": 2,
"day": 11,
"skill": "scope",
"kind": "free",
"prompt": "Some people think that parents should be legally responsible for crimes committed by their teenage children. To what extent do you agree or disagree?",
"stem": "Write a full plan: thesis, two topic sentences, and for each body a two-step because-chain and one proving example. Notes are fine; the AI judges it with the plan rubric.",
"rubric": {
"ref": "plan",
"traps": [
"'Legally responsible' means facing fines or prosecution, not 'should supervise more' or 'are partly to blame'. A plan about good parenting answers a neighbouring question.",
"'Teenage' children: arguments about toddlers or adult children are off-scope.",
"Explaining the causes of youth crime without saying whether parents should carry legal liability for it."
],
"band8": "Thesis: I largely disagree: parents should be liable only where their own neglect made the crime possible, because blanket liability punishes families for choices teenagers make out of their sight. Body 1: most offending happens away from home, so liability without fault punishes parents who did everything right; chain: fines fall hardest on poor, often single, parents, so the household becomes less stable, which raises the risk of further offending. Example: a single mother working night shifts is fined after her sixteen-year-old shoplifts; to pay the fine she takes more shifts and is home even less. Body 2: concession: where a parent's negligence enabled the crime, liability is fair; chain: the law already punishes negligence elsewhere, so targeted liability deters careless parents without punishing conscientious ones. Example: a parent who leaves a loaded gun in an unlocked drawer; knowing they could be prosecuted, parents are more likely to lock it away."
},
"tip": "Circle 'legally': your thesis must say whether the law should hold parents responsible, not whether parents influence teenagers."
},
{
"id": "s2d12-1",
"stage": 2,
"day": 12,
"skill": "relevance",
"kind": "multi",
"prompt": "Some people think that museums and art galleries should be free for everyone to enter. To what extent do you agree or disagree?",
"stem": "Which sentences should be cut because they do not serve the paragraph's claim? Select all that apply.",
"passage": "(1) Free entry would widen who visits museums, not just how many visit. (2) A ticket price that seems trivial to a professional can deter a low-income family of five, who must pay for every member. (3) Many museums also have excellent cafes and gift shops that visitors enjoy. (4) Removing the charge lets such families visit casually, for an hour on a rainy afternoon, rather than saving up for one planned trip a year. (5) Museums in Paris, such as the Louvre, attract millions of visitors every year. (6) Children taken that often come to treat the museum as a familiar place rather than an occasion, and are more likely to return as adults.",
"options": [
{
"text": "Sentence 1",
"correct": false,
"why": "The claim itself: keep. Note it is about WHO visits, which sets the test for every other sentence."
},
{
"text": "Sentence 2",
"correct": false,
"why": "The first step of the chain: a price deters a specific group. Keep."
},
{
"text": "Sentence 3",
"correct": true,
"why": "Cafes and gift shops have nothing to do with whether entry should be free or who visits. Cut."
},
{
"text": "Sentence 4",
"correct": false,
"why": "The second step: free entry changes how often such families can come. 'Such families' links back to S2. Keep."
},
{
"text": "Sentence 5",
"correct": true,
"why": "Proves popularity, not access, and the Louvre charges most adult visitors, so it cannot illustrate free entry at all. Cut."
},
{
"text": "Sentence 6",
"correct": false,
"why": "The outcome that completes the chain: casual visits build a lifelong habit. Keep."
}
],
"tip": "A sentence earns its place only if removing it would break the chain. Test each one."
},
{
"id": "s2d12-2",
"stage": 2,
"day": 12,
"skill": "example",
"kind": "mcq",
"prompt": "Some people think that governments should require food companies to put clear warning labels on unhealthy products. To what extent do you agree or disagree?",
"stem": "The writer's claim is below. Which example would best prove it?",
"passage": "Claim: Warning labels change what shoppers buy, because they interrupt a habitual choice at the moment of purchase.",
"options": [
{
"text": "After Chile required black 'high in sugar' warnings on packaging in 2016, household purchases of labelled sugary drinks fell by nearly a quarter within eighteen months.",
"correct": true,
"why": "Correct. It contains the cause (a label at the point of sale) and the effect the claim predicts (shoppers bought less of the labelled product)."
},
{
"text": "Cigarette packets in Australia carry large graphic health warnings, which shows that governments are able to regulate how products are packaged.",
"correct": false,
"why": "Proves that packaging can be regulated, not that labels change food purchases. Wrong product and wrong claim."
},
{
"text": "Chile introduced bold black warning labels on foods high in sugar, salt and fat in 2016, and surveys found that most shoppers had noticed the labels and understood what they meant.",
"correct": false,
"why": "A near miss. Noticing a label is not the same as buying differently, so the effect the claim needs is missing."
},
{
"text": "Warning labels are now used in several countries in Latin America, which proves that they are becoming a popular policy around the world.",
"correct": false,
"why": "Proves the policy is spreading, not that it works. Popularity is the commonest non-proving example."
}
],
"tip": "An example proves a claim only if it shows the claim's cause producing the claim's effect."
},
{
"id": "s2d12-3",
"stage": 2,
"day": 12,
"skill": "thesis",
"kind": "mcq",
"prompt": "Some people think that cities should limit the number of tourists who can visit each day. To what extent do you agree or disagree?",
"stem": "Which concession sentence concedes a real point without undermining the thesis?",
"passage": "Thesis: I agree that the most crowded historic cities should cap daily visitor numbers.",
"options": [
{
"text": "Admittedly, a cap would cost some local businesses income on the busiest days, but that loss is small beside the long-term damage overcrowding does to the very attractions those businesses depend on.",
"correct": true,
"why": "Correct. It names a specific cost, then shows why it does not outweigh the case for caps, so the position survives and looks stronger for having faced the objection."
},
{
"text": "Admittedly, tourism is the main source of income for many historic cities, so limiting visitors could seriously damage hotels, restaurants and the jobs they provide, which is a strong reason against caps.",
"correct": false,
"why": "Concedes and then agrees with the objection. Left unanswered, this sentence argues against the thesis."
},
{
"text": "Of course, limiting tourists has both advantages and disadvantages, and every city is different.",
"correct": false,
"why": "A hedge, not a concession: it concedes nothing specific and blurs the position."
},
{
"text": "Although some people disagree, caps are clearly the best solution and their objections are not important.",
"correct": false,
"why": "Dismisses the other side without naming or answering it. Examiners read this as assertion, not balance."
}
],
"tip": "A concession names a specific cost, then shows why your position survives it."
},
{
"id": "s2d12-4",
"stage": 2,
"day": 12,
"skill": "scope",
"kind": "free",
"prompt": "In many countries, people are spending more money on their pets than ever before. Why is this happening? Is it a positive or negative development?",
"stem": "Write a full plan: thesis, two topic sentences, and for each body a two-step because-chain and one proving example. Notes are fine; the AI judges it with the plan rubric.",
"rubric": {
"ref": "plan",
"traps": [
"The first question is about rising SPENDING, not why people own pets: 'pets are good company' explains ownership, not why spending per pet is growing.",
"The second question needs a verdict on the development itself, the growth in spending, not on whether pets are good for people.",
"Answering only one question, or merging the two so the causes paragraph turns into praise of pets."
],
"band8": "Thesis: spending has risen because many people now treat pets as family members rather than animals, and this is largely positive, though it has created a market that profits from owners' guilt. Body 1 (why): smaller households and later parenthood mean a pet often takes the place of a child, so owners buy what they would buy a child: insurance, specialist food, medical treatment. Example: a childless couple in their thirties pays for surgery on an elderly dog that a farmer two generations ago would have had put down. Body 2 (verdict): positive because animals receive care that reduces suffering; partly negative because premium products with no proven benefit rely on owners equating price with love; chain: guilt makes owners less sensitive to price, so the market expands into products such as 'gourmet' pet food sold at several times the price of standard brands."
},
"tip": "Two questions, two answers: write the answer to each in your thesis before you plan the bodies."
},
{
"id": "s2d13-1",
"stage": 2,
"day": 13,
"skill": "cohesion",
"kind": "mcq",
"prompt": "Some people think that schools should teach children how to manage money. To what extent do you agree or disagree?",
"stem": "Which version manages cohesion so that it is barely noticed, as Band 8 requires?",
"options": [
{
"text": "Firstly, it is important to note that financial education is very important for young people nowadays. Moreover, it is a well-known fact that many young people get into serious debt at an early age. Furthermore, credit cards and online loans are easier to obtain than ever before. In addition to this, schools are clearly the best place where all students can learn these essential life skills.",
"correct": false,
"why": "Every sentence opens with a label, and the points are listed rather than connected: nothing explains how easy credit leads to debt or why schools should respond. Classic Band 7 cohesion, and the filler phrases add length, not meaning."
},
{
"text": "Young people meet credit early. However, buy-now-pay-later offers are everywhere. Therefore, sixteen-year-olds notice only the first instalment. Consequently, schools should teach how repayments add up.",
"correct": false,
"why": "The linkers misstate the relationships: 'However' signals contrast where the second sentence actually explains the first. Wrong linkers are worse than none."
},
{
"text": "Young people now meet credit long before they meet a payslip: buy-now-pay-later offers sit at the checkout of almost every online shop. A sixteen-year-old who has never totalled the instalments on several purchases notices only the first small payment. Teaching that simple calculation at school would let students see the real price before the habit forms, not after the first missed payment.",
"correct": true,
"why": "Correct. The links come from content and reference ('that simple calculation' points back to totalling the instalments), so each sentence follows from the last without a single template linker."
},
{
"text": "Young people meet credit early. This is because of buy-now-pay-later offers. This means they only notice the first payment. This is why schools should teach it.",
"correct": false,
"why": "Three sentences hinge on 'this', and the final 'it' has no clear referent. Repetitive referencing is as mechanical as repeated linkers."
}
],
"tip": "If you could delete every linker and the paragraph still flowed, the cohesion is coming from the right place."
},
{
"id": "s2d13-2",
"stage": 2,
"day": 13,
"skill": "relevance",
"kind": "mcq",
"prompt": "Some people believe that the main cause of rising obesity is the easy availability of cheap processed food. To what extent do you agree or disagree?",
"stem": "The writer agrees. In which sentence does the paragraph start to drift away from its claim?",
"passage": "(1) Cheap processed food is the main driver of rising obesity because it changes what people eat by default. (2) When a ready meal costs less than the ingredients for the same dish, busy households choose it most nights. (3) These meals are engineered to be calorie-dense, so people consume more energy without feeling fuller. (4) Exercise is also important for health, and many people now spend most of the day sitting at desks. (5) Gyms are expensive, which puts regular exercise out of reach for many families. (6) Governments should therefore subsidise sports clubs.",
"options": [
{
"text": "Sentence 3",
"correct": false,
"why": "S3 continues the chain: cheap meals are calorie-dense, so people take in more energy. Still on the claim."
},
{
"text": "Sentence 4",
"correct": true,
"why": "Correct. Exercise could be relevant in a 'main cause' essay if it were weighed ('Inactivity matters less, because...'), but S4 simply adds it as another factor for health in general, and from here the paragraph argues a different thesis."
},
{
"text": "Sentence 5",
"correct": false,
"why": "S5 is clearly off the claim, but it only continues a turn that S4 has already made."
},
{
"text": "Sentence 6",
"correct": false,
"why": "S6 is the most obviously irrelevant sentence, which makes it tempting, but the drift started two sentences earlier."
}
],
"tip": "'Main cause' lets you mention other causes only to rank them below yours."
},
{
"id": "s2d13-3",
"stage": 2,
"day": 13,
"skill": "development",
"kind": "mcq",
"prompt": "Some people think that the minimum age for getting a driving licence should be raised to 21. To what extent do you agree or disagree?",
"stem": "The chain from S2 to S3 has a gap. Which change repairs it best?",
"passage": "(1) Raising the driving age to 21 would save lives. (2) Young drivers are involved in far more serious accidents than older drivers. (3) Therefore, raising the age would reduce road deaths.",
"options": [
{
"text": "Add after S2: 'Part of this risk comes from age, not inexperience: the brain's capacity to weigh risk is still maturing in the late teens, so an eighteen-year-old beginner takes chances a twenty-one-year-old beginner would avoid.'",
"correct": true,
"why": "Correct. It supplies the missing link: why age, rather than experience, drives the risk, which is the only reason raising the age would help."
},
{
"text": "Add after S2: 'Young drivers lack experience, so they often misjudge hazards such as sharp bends, wet roads and the speed of oncoming traffic, and on a fast rural road a single misjudgement of that kind can be fatal for them and their passengers.'",
"correct": false,
"why": "The most tempting option, but it weakens the case: a 21-year-old beginner is just as inexperienced. Inexperience argues for more supervised practice, not a higher age."
},
{
"text": "Add after S2: 'This is a serious problem in many countries, and the statistics are alarming.'",
"correct": false,
"why": "Emphasis, not a causal step. It restates S2 more loudly."
},
{
"text": "Replace S3 with: 'Therefore, young people should be required to take more driving lessons before their test.'",
"correct": false,
"why": "Changes the policy. The paragraph would no longer support raising the age, which is what the prompt asks about."
}
],
"tip": "Check that your causal step supports YOUR policy, not a neighbouring one."
},
{
"id": "s2d13-4",
"stage": 2,
"day": 13,
"skill": "thesis",
"kind": "free",
"prompt": "Some people say that the internet has made it easier for people to make friends. Others say it has made it harder to form close friendships. Discuss both views and give your own opinion.",
"stem": "Write a full plan: thesis, two topic sentences, and for each body a two-step because-chain and one proving example. Notes are fine; the AI judges it with the plan rubric.",
"rubric": {
"ref": "plan",
"traps": [
"The two views are not opposites: one is about making friends, the other about CLOSE friendships. An opinion that simply picks a side misses that both can be true.",
"Drifting to general effects of the internet, such as cyberbullying or misinformation, which are not about friendship.",
"Debating whether online friends are 'real' without deciding whether the internet makes close friendships harder to form."
],
"band8": "Thesis: both views are right about different things: the internet makes it far easier to start friendships but harder to deepen them, and the second matters more. Body 1: shared-interest communities let people find others with rare interests, so isolated people gain a first connection; example: a teenager in a small town who is the only one at school interested in astronomy joins an online club and later meets members at a stargazing night. Body 2: close friendship needs sustained attention that constant online contact fragments; chain: when dozens of weak ties compete for an evening, fewer hours go to the two or three relationships that need long conversation, so those stay shallow; example: friends who message daily but have not spent an evening together in a year. Opinion: ease of starting does not compensate, because closeness, not number, is what protects against loneliness."
},
"tip": "When two views are not exact opposites, your thesis can say both are partly right, but it must still say which matters more."
},
{
"id": "s2d14-1",
"stage": 2,
"day": 14,
"skill": "lexis",
"kind": "mcq",
"prompt": "Some people think that governments should encourage households to install solar panels. To what extent do you agree or disagree?",
"stem": "Which version contains imprecise collocations that would hold Lexical Resource at Band 7?",
"options": [
{
"text": "Rooftop solar substantially lowers household bills and reduces reliance on the grid. On hot afternoons it also eases peak demand, when air conditioners push the network to its limit.",
"correct": false,
"why": "Precise and natural: 'lowers bills', 'reduces reliance on', 'eases peak demand' and 'push to its limit' are all standard collocations."
},
{
"text": "Rooftop solar does a lot to cut household bills and makes families less dependent on the grid. On hot afternoons it also takes some pressure off the network when everyone switches on their air conditioners.",
"correct": false,
"why": "Plain and slightly conversational ('does a lot'), but every collocation is correct. Plain wording is not the same as imprecise wording."
},
{
"text": "Rooftop solar plays a key factor in lowering household costs, since it gives families a high amount of independence from the grid. On hot afternoons it also makes a strong difference to peak demand.",
"correct": true,
"why": "Correct. 'Plays a key factor' blends 'plays a key role' and 'is a key factor'; 'a high amount of independence' should be 'a large degree of'; 'makes a strong difference' should be 'makes a big difference'. Three slips like these keep LR at 7."
},
{
"text": "Rooftop solar goes a long way towards lowering household bills and gives families a degree of independence from the grid. On hot afternoons it also relieves pressure on the network at times of peak demand.",
"correct": false,
"why": "Less common but accurate: 'goes a long way towards', 'a degree of independence', 'relieves pressure on'. This is the kind of range that earns 8."
}
],
"tip": "When a phrase sounds impressive, check that the verb and noun actually belong together."
},
{
"id": "s2d14-2",
"stage": 2,
"day": 14,
"skill": "example",
"kind": "mcq",
"prompt": "Some people think that governments should ban the sale of new petrol and diesel cars within the next ten years. To what extent do you agree or disagree?",
"stem": "The writer agrees. Which diagnosis would an examiner agree with?",
"passage": "(1) A ban within ten years is realistic because electric cars are becoming cheap enough for most buyers to switch without hardship. (2) Battery prices have fallen steeply over the past decade, and the battery is the most expensive part of an electric car. (3) As a result, the price gap between electric and petrol models is narrowing every year. (4) Norway, for example, already has a very high proportion of electric cars among new sales. (5) A ten-year deadline would therefore not leave ordinary drivers stranded.",
"options": [
{
"text": "S4 is a strong example because it uses a real country with documented figures, and Norway is widely cited as a model; the paragraph's only real weakness is that S5 is too short to conclude it convincingly.",
"correct": false,
"why": "Overrates S4. A real country is not automatically a proving example; it must show the claim's mechanism."
},
{
"text": "The paragraph has no causal chain: S2 and S3 are unrelated facts about batteries and prices.",
"correct": false,
"why": "Misattributes the problem. S2 and S3 form a genuine chain: cheaper batteries, so cheaper cars. The weakness is the example, not the chain."
},
{
"text": "S4 should give the exact percentage of new cars in Norway that are electric, because precise figures are what lift an example to Band 8.",
"correct": false,
"why": "A near miss. A precise share would still prove adoption, not affordability. Precision does not fix a mismatch."
},
{
"text": "S1 to S3 is a sound chain, but S4 proves only that adoption is high in one country, and Norway's uptake was driven largely by tax exemptions, so it does not show falling prices making cars affordable.",
"correct": true,
"why": "Correct. The example shows the effect (high uptake) with a different cause (tax breaks), so it does not prove this claim. An example of falling prices bringing an electric model within reach of a typical buyer would."
}
],
"tip": "Check the cause in your example, not just the effect: the right outcome with the wrong cause proves nothing."
},
{
"id": "s2d14-3",
"stage": 2,
"day": 14,
"skill": "cohesion",
"kind": "order",
"prompt": "Some people think that secondary schools should start later in the morning. To what extent do you agree or disagree?",
"stem": "Reorder the scrambled sentences into a coherent body paragraph. Use the reference words to find the links.",
"options": [
{
"text": "Starting secondary school later would raise teenagers' achievement for a biological reason rather than a disciplinary one.",
"correct": false,
"why": "Topic sentence: the claim, framed as biology rather than laziness."
},
{
"text": "During adolescence, the body releases the sleep hormone melatonin later at night, so most teenagers cannot fall asleep much before eleven.",
"correct": false,
"why": "Explains the 'biological reason' promised in the topic sentence."
},
{
"text": "An early start therefore leaves them well short of the eight to ten hours of sleep they need.",
"correct": false,
"why": "'Therefore' and 'them' only work after the late-sleep fact."
},
{
"text": "This shortfall shows up in class as poorer attention and memory, especially in the first lessons of the day.",
"correct": false,
"why": "'This shortfall' refers to the missing hours of sleep."
},
{
"text": "When Seattle's public high schools moved their start time from 7.50 to 8.45 in 2016, a study found that students slept over half an hour longer and earned higher grades in their first lesson.",
"correct": false,
"why": "The proving example: the cause (later start) producing the effect (more sleep, better first-lesson grades)."
},
{
"text": "Such a change asks schools to adjust a timetable, not teenagers to fight their own biology.",
"correct": false,
"why": "'Such a change' points back to Seattle's later start and closes on the claim."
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
"tip": "In a causal paragraph, each sentence should be the consequence of the one before. If two could swap, the chain is loose."
},
{
"id": "s2d14-4",
"stage": 2,
"day": 14,
"skill": "thesis",
"kind": "free",
"prompt": "Some people believe that artificial intelligence will create more jobs than it destroys. To what extent do you agree or disagree?",
"stem": "Write a full plan: thesis, two topic sentences, and for each body a two-step because-chain and one proving example. Notes are fine; the AI judges it with the plan rubric.",
"rubric": {
"ref": "plan",
"traps": [
"'More jobs than it destroys' is a net comparison: the plan must address both creation and destruction and say which is larger, not just list new jobs.",
"Arguing that AI makes work easier or more productive, which is about the quality of work, not the number of jobs.",
"Ignoring who: jobs created for engineers in one city do not offset jobs lost by clerks elsewhere, and a plan that notices this has a sharper position."
],
"band8": "Thesis: I disagree for at least the next two decades: AI may eventually create as many jobs as it removes, but in the medium term losses will outpace gains because the new roles demand skills the displaced do not have. Body 1 (concession): past technologies created more work than they destroyed; chain: cheaper production lowers prices, so demand grows and new industries appear; example: spreadsheets cut the number of bookkeeping clerks but helped create far more jobs in accounting and financial analysis. Body 2 (position): AI automates thinking tasks across many sectors at once, so displaced workers cannot simply move to the next sector; chain: the new jobs, such as auditing AI systems, require advanced training, so a fifty-year-old claims processor cannot fill them, and unemployment rises even if total vacancies grow. Example: an insurer that automates claims handling cuts hundreds of clerks while hiring a few dozen data specialists."
},
"tip": "A 'more than' prompt is a comparison: your thesis must say which side is bigger and why."
},
{
"id": "s2d15-1",
"stage": 2,
"day": 15,
"skill": "scope",
"kind": "mcq",
"prompt": "Some people think that the main responsibility for protecting the environment lies with individuals. Others believe it lies with governments and large companies. Discuss both views and give your own opinion.",
"stem": "Which pair of topic sentences discusses both views and answers the exact question?",
"options": [
{
"text": "Individuals can recycle, cycle to work instead of driving and eat less meat, all of which reduce pollution and emissions. / Governments, meanwhile, can pass environmental laws, tax the worst polluters and invest heavily in renewable energy such as wind and solar power.",
"correct": false,
"why": "Lists what each side can do. The question is who carries the MAIN responsibility; ability is not responsibility, and there is no position."
},
{
"text": "Individuals are mainly responsible because their daily choices add up. / Individual choices matter because millions of small actions make a big difference.",
"correct": false,
"why": "Repeats one point and never presents the governments-and-companies view, so 'discuss both views' is not met."
},
{
"text": "Those who blame individuals argue that every factory ultimately exists to meet consumer demand. / Yet consumers can choose only among the products and transport systems that governments and corporations create, so the main responsibility lies with them.",
"correct": true,
"why": "Correct. Both views appear in their strongest form, and the second sentence gives the reason that decides the main responsibility, so the position is clear."
},
{
"text": "Environmental problems such as climate change and plastic pollution are becoming more serious every year. / Therefore, everyone must work together to solve them.",
"correct": false,
"why": "Background plus a hedge. 'Everyone must work together' refuses to answer the question of main responsibility."
}
],
"tip": "'Main' asks you to rank. A plan in which everyone is responsible has not answered."
},
{
"id": "s2d15-2",
"stage": 2,
"day": 15,
"skill": "relevance",
"kind": "multi",
"prompt": "Some people believe that primary school children should not be given homework. To what extent do you agree or disagree?",
"stem": "The writer agrees. Which sentences should be cut? Select all that apply.",
"passage": "(1) Homework in primary school does little for learning and costs children time they need for other things. (2) Large reviews of research have found only a weak link between homework and achievement for children of primary age, though the link is stronger for older students. (3) The hour a seven-year-old spends on worksheets is an hour not spent reading for pleasure, playing outside or simply resting. (4) Sleep matters here too: a child who stays up to finish a worksheet arrives at school tired and absorbs less the next day. (5) Many parents also feel that the primary curriculum has become overcrowded with new subjects such as coding. (6) Teachers in many countries are underpaid and overworked. (7) Removing homework at this age would therefore protect the activities that build young children's development.",
"options": [
{
"text": "Sentence 2",
"correct": false,
"why": "Evidence for the first half of the claim (little benefit), with the age limit that keeps it on 'primary'. Keep."
},
{
"text": "Sentence 3",
"correct": false,
"why": "The second half of the claim (time cost), made concrete. Keep."
},
{
"text": "Sentence 4",
"correct": false,
"why": "Looks like a detour, but it extends the time-cost argument: lost sleep means less learning the next day. Keep."
},
{
"text": "Sentence 5",
"correct": true,
"why": "An overcrowded curriculum is a different complaint, about school hours, not homework. Cut."
},
{
"text": "Sentence 6",
"correct": true,
"why": "Teachers' pay has no link to whether children should get homework. It could be relevant only if it argued that marking homework takes time from lesson planning, and it does not. Cut."
},
{
"text": "Sentence 7",
"correct": false,
"why": "Conclusion tying the paragraph back to the claim. Keep."
}
],
"tip": "'Interesting and true' is not the test. 'Needed for this claim' is."
},
{
"id": "s2d15-3",
"stage": 2,
"day": 15,
"skill": "thesis",
"kind": "mcq",
"prompt": "Some people believe that online courses will soon replace traditional university teaching. To what extent do you agree or disagree?",
"stem": "Which concession concedes a real point and keeps the writer's position intact?",
"passage": "Thesis: I disagree: online courses can replace lectures, but not the supervised practice that many degrees depend on.",
"options": [
{
"text": "It is true that online learning is cheaper and more flexible, since students avoid rent and travel costs and can study around a job, and for most students these practical advantages will prove decisive.",
"correct": false,
"why": "Concedes and then accepts the opposing conclusion. This sentence flips the essay's position."
},
{
"text": "It is true that recorded lectures can be replayed, which suits students with jobs; however, the parts of a degree that build skill, such as laboratory work and clinical placements, cannot be replayed on a screen.",
"correct": true,
"why": "Correct. It concedes exactly what the thesis already allows (lectures) and returns to the line the thesis draws (supervised practice)."
},
{
"text": "Admittedly, online learning has become very popular in recent years, especially since the pandemic.",
"correct": false,
"why": "Concedes popularity, which nobody disputes and which says nothing about replacement. Filler, not a concession that engages the argument."
},
{
"text": "Although online learning will never be as good as classroom teaching in any way, some students like it.",
"correct": false,
"why": "The overstatement contradicts the thesis, which grants that online lectures work, and 'some students like it' is too vague to be a real point."
}
],
"tip": "The best concession grants something your thesis already allows, then shows where the line holds."
},
{
"id": "s2d15-4",
"stage": 2,
"day": 15,
"skill": "relevance",
"kind": "free",
"prompt": "In many towns, small local shops are closing because of competition from large supermarkets and online retailers. What problems does this cause for local communities? What can be done to solve these problems?",
"stem": "Write a full plan: thesis, two topic sentences, and for each body a two-step because-chain and one proving example. Notes are fine; the AI judges it with the plan rubric.",
"rubric": {
"ref": "plan",
"traps": [
"The problems must be for local COMMUNITIES (social contact, high streets, older or car-less residents), not just lost profits for shop owners.",
"Each solution must answer a problem you named; general advice to 'support local business' does not match a specific problem.",
"Arguing that supermarkets are cheaper or better, which is a different question."
],
"band8": "Thesis: closures remove the everyday meeting places and walkable services that older and car-less residents rely on, and the best response is to cut the cost of high-street premises while letting empty shops take on community uses. Problem 1: a high street of empty units loses passing trade, so the remaining businesses close too, and residents without cars must travel further for basics; example: a pensioner in a market town whose nearest grocer and pharmacy have gone faces a bus journey to an out-of-town supermarket. Problem 2: shops are where neighbours meet by chance, so their loss increases isolation. Solutions matched: business-rate relief for small shops, so rent and rates are no longer the deciding cost; converting empty units into libraries, clinics or cafes, which restores a reason to visit the street."
},
"tip": "In problem-solution essays, draw a line from each solution to the problem it fixes."
},
{
"id": "s2d16-1",
"stage": 2,
"day": 16,
"skill": "development",
"kind": "mcq",
"prompt": "Some people think that the best way to reduce plastic waste is to ban single-use plastic products. To what extent do you agree or disagree?",
"stem": "The writer agrees. Which diagnosis would an examiner agree with?",
"passage": "(1) Banning single-use plastic items is the most reliable way to cut plastic waste, because it removes the choice rather than relying on goodwill. (2) Campaigns that ask shoppers to bring their own bags depend on people remembering, and on a busy day most forget. (3) A ban, by contrast, makes the reusable option the only option at the checkout. (4) Shoppers adjust quickly: within weeks, carrying a bag becomes a habit rather than an effort. (5) Kenya's 2017 ban on plastic carrier bags, enforced with heavy fines, was followed by a sharp fall in the number of bags blocking drains and littering streets. (6) Persuasion asks people to change, whereas a ban changes the situation in which they choose.",
"options": [
{
"text": "The example in S5 does not prove the claim, because Kenya is a developing country with very different shopping habits, and the prompt is about plastic waste in general rather than in one region of the world.",
"correct": false,
"why": "Misattributes. Kenya shows the claim's exact mechanism, an enforced ban, producing the claim's effect, less plastic waste. Nothing in the prompt restricts it to rich countries."
},
{
"text": "Band 8 Task Response: S2 and S3 support 'best' by comparing a ban with its main rival, S4 explains why it works, and S5 shows cause producing effect. Bag charges go unmentioned, but one strong comparison is enough.",
"correct": true,
"why": "Correct. Recognising a strong paragraph matters as much as spotting a weak one: over-criticising leads you to rewrite what already works."
},
{
"text": "The paragraph is mechanical: 'by contrast' in S3 and 'whereas' in S6 are template linkers that an examiner would mark down.",
"correct": false,
"why": "These linkers express real contrasts between a ban and persuasion, which is the paragraph's argument. Linkers are mechanical only when they label rather than connect."
},
{
"text": "The paragraph does not answer 'best way', because it never mentions any alternative to a ban.",
"correct": false,
"why": "S2 and S3 compare a ban with awareness campaigns, the main alternative, so 'best' is addressed directly."
}
],
"tip": "Before you diagnose a fault, name the sentence that contains it. If you cannot, the fault may not exist."
},
{
"id": "s2d16-2",
"stage": 2,
"day": 16,
"skill": "relevance",
"kind": "mcq",
"prompt": "Some people believe that tourism to remote natural areas, such as Antarctica, should be banned. To what extent do you agree or disagree?",
"stem": "In which sentence does the paragraph begin to drift away from the prompt?",
"passage": "(1) Tourism to remote areas should be strictly limited rather than banned, because a small number of visitors can fund the protection these places need. (2) Permit fees can pay for rangers, research and clean-up work that governments are often unwilling to fund. (3) The Galapagos Islands, for example, charge foreign visitors an entry fee, part of which goes towards managing the national park. (4) Visitors who have seen such places also tend to return home as advocates for protecting them. (5) The strongest case for a ban is the carbon cost of reaching such places, but a cap on numbers limits that cost as well. (6) Air travel as a whole produces a growing share of global emissions, and short-haul flights are often the least necessary. (7) Airlines should therefore be required to invest in cleaner fuels.",
"options": [
{
"text": "Sentence 4",
"correct": false,
"why": "A second benefit of limited tourism: visitors become advocates. On the claim."
},
{
"text": "Sentence 5",
"correct": false,
"why": "A concession answered with the paragraph's own policy: the carbon objection is met by the cap. Still on the claim, and exactly what a Band 8 paragraph does."
},
{
"text": "Sentence 6",
"correct": true,
"why": "Correct. 'Air travel as a whole' widens the subject from tourism to remote areas to all flights, and 'short-haul flights' are irrelevant to Antarctica. S7 then finishes an argument about airlines."
},
{
"text": "Sentence 7",
"correct": false,
"why": "S7 is plainly off-scope, but the turn happened in S6."
}
],
"tip": "Watch for the moment the subject of a sentence gets bigger: 'air travel as a whole' is a different essay."
},
{
"id": "s2d16-3",
"stage": 2,
"day": 16,
"skill": "example",
"kind": "mcq",
"prompt": "Some people think that the news media focuses too much on negative stories. To what extent do you agree or disagree?",
"stem": "The writer's claim is below. Which example would best prove it?",
"passage": "Claim: A constant diet of bad news makes audiences less likely to act on problems, because people who feel helpless stop paying attention.",
"options": [
{
"text": "War, crime and natural disasters fill the front pages of most newspapers and the opening minutes of most news broadcasts every day of the week.",
"correct": false,
"why": "Proves that news is negative, which is the premise, not that negativity causes inaction."
},
{
"text": "Large international surveys of news audiences, such as the Reuters Institute's annual Digital News Report, have found that a substantial and growing share of people in many countries now say they sometimes or often avoid the news altogether, a habit researchers call news avoidance.",
"correct": false,
"why": "A near miss: real and relevant, but as stated it shows avoidance exists without showing that negativity causes it or that avoiders then fail to act. Half the chain is missing."
},
{
"text": "Consider a viewer who sees nightly reports of wildfires but never hears what anyone is doing about them: told only that the problem is vast, she decides nothing she does will matter, stops following the story and ignores her council's consultation on local fire breaks.",
"correct": true,
"why": "Correct. A hypothetical, but it walks through every step of the claim: negative coverage, helplessness, lost attention and a missed chance to act."
},
{
"text": "Psychologists generally agree that too much bad news is harmful to mental health and can increase anxiety.",
"correct": false,
"why": "Vague authority on a different effect. Anxiety is not inaction, so this proves a neighbouring claim."
}
],
"tip": "A hypothetical example is fine at Band 8 if it is specific and shows every link in your chain."
},
{
"id": "s2d16-4",
"stage": 2,
"day": 16,
"skill": "thesis",
"kind": "free",
"prompt": "Some people think that governments should spend money on protecting old buildings. Others believe the money would be better spent on building new housing. Discuss both views and give your own opinion.",
"stem": "Write a full plan: thesis, two topic sentences, and for each body a two-step because-chain and one proving example. Notes are fine; the AI judges it with the plan rubric.",
"rubric": {
"ref": "plan",
"traps": [
"The issue is how to spend limited PUBLIC money, so 'old buildings are beautiful' is relevant only if it explains why they deserve public funds ahead of homes.",
"A thesis that says both are important without saying which comes first, or how the money should be divided, is a hedge.",
"Treating 'old buildings' as only famous monuments: ordinary historic houses and high streets are where the conflict with housing is sharpest."
],
"band8": "Thesis: housing should take priority, but protection money is best spent converting old buildings into homes, which serves both aims. Body 1 (heritage view): historic districts attract visitors and give towns an identity, so neglecting them costs local income; example: a cathedral city whose old centre draws coach tours that support hundreds of small businesses. Body 2 (housing view and my position): a shortage of homes pushes up rents, so nurses and teachers leave and services suffer, a cost residents bear every day rather than occasionally; chain: money for homes has a direct, measurable effect, while the benefits of preservation are spread thinly. Resolution: grants to turn empty historic mills or offices into flats protect the building and add homes; example: a disused Victorian mill converted into apartments."
},
"tip": "When a prompt pits two spending choices against each other, your thesis must say which comes first, or how to divide the money."
},
{
"id": "s2d17-1",
"stage": 2,
"day": 17,
"skill": "cohesion",
"kind": "mcq",
"prompt": "Some people think that cities should build more high-rise apartment blocks to solve housing shortages. To what extent do you agree or disagree?",
"stem": "Which version would an examiner describe as cohesion that attracts no attention?",
"options": [
{
"text": "High-rise blocks house a great many families on a comparatively small plot of land. Notwithstanding this, they are considerably cheaper per home to build in central areas. In light of the aforementioned, residents are able to live near their place of work. Thus, commuting times are reduced accordingly for all concerned.",
"correct": false,
"why": "The fluent writer's trap: impressive linkers used with the wrong meaning. 'Notwithstanding this' signals a contrast where none exists, and 'in light of the aforementioned' is padding. Misused formal linkers cost marks in both CC and LR."
},
{
"text": "High-rise blocks fit many homes onto a plot that would otherwise hold a handful of houses. On expensive central land, that density is what makes each flat affordable to build. It also lets residents live within walking distance of their work, so the city gains housing without adding cars to its roads.",
"correct": true,
"why": "Correct. 'That density' and 'It' link back clearly, and each sentence follows as a consequence. The reader notices the argument, not the linking."
},
{
"text": "Firstly, high-rise blocks house many families on a small area of land. Secondly, they are cheaper to build per home in central areas. Thirdly, residents can live near their work. Finally, this reduces commuting.",
"correct": false,
"why": "List labels turn a chain into a list. The ideas are causally connected, but the linkers hide that connection."
},
{
"text": "High-rise blocks house many families on a small plot of land, and this is good because it is cheaper, and this also means that people can live close to their work, and this reduces commuting, which is good for the city.",
"correct": false,
"why": "One run-on sentence held together by 'and this'. The ideas progress, but the repetition of 'this' and 'good' makes the linking very noticeable."
}
],
"tip": "Formal linkers impress only when they are used correctly; misusing 'notwithstanding' costs more than using none."
},
{
"id": "s2d17-2",
"stage": 2,
"day": 17,
"skill": "relevance",
"kind": "multi",
"prompt": "In some countries, a growing number of adults are choosing not to have children. What are the reasons for this? Is it a positive or negative development?",
"stem": "This is the writer's REASONS paragraph. Which sentences should be cut or moved out of it? Select all that apply.",
"passage": "(1) The main reason is that raising a child now costs more, in money and in time, than many adults are willing or able to give. (2) In large cities, a home with a spare bedroom can take a large share of a young couple's income. (3) Childcare fees add to this, often equalling a second rent until the child starts school. (4) Many couples also both work long hours, which leaves little time for parenting. (5) Countries with ageing populations face a shrinking workforce and rising pension costs. (6) Some governments, such as Hungary's, have offered generous tax breaks to parents. (7) For many couples, then, having no children is less a rejection of parenthood than a response to its price.",
"options": [
{
"text": "Sentence 2",
"correct": false,
"why": "The first strand of cost: housing. Keep."
},
{
"text": "Sentence 3",
"correct": false,
"why": "'Adds to this' builds the cost argument with childcare. Keep."
},
{
"text": "Sentence 4",
"correct": false,
"why": "Time is part of the cost named in S1, so this is a second strand of the same reason. Keep."
},
{
"text": "Sentence 5",
"correct": true,
"why": "Relevant to the essay, but it is an effect on society, which belongs in the evaluation paragraph. In a reasons paragraph it interrupts the chain. Move it."
},
{
"text": "Sentence 6",
"correct": true,
"why": "A government response, not a reason adults choose to be childless. It could support the cost argument only if it showed tax breaks changing decisions, and it does not. Cut."
},
{
"text": "Sentence 7",
"correct": false,
"why": "The conclusion that ties the reasons together. Keep."
}
],
"tip": "A sentence can be relevant to the essay and still be in the wrong paragraph."
},
{
"id": "s2d17-3",
"stage": 2,
"day": 17,
"skill": "scope",
"kind": "mcq",
"prompt": "Some people think that sport at school should focus on competitive team games. Others believe it should focus on activities students can continue as adults, such as swimming or yoga. Discuss both views and give your own opinion.",
"stem": "Which pair of topic sentences discusses both views on the exact question and signals a clear position?",
"options": [
{
"text": "Competitive games can humiliate less athletic students in front of their classmates, who then come to dislike exercise altogether. / Activities like yoga and swimming are less competitive and therefore more inclusive, so every type of student can take part and improve at their own pace.",
"correct": false,
"why": "Both bodies argue for one side. The team-games view is never presented on its own terms, so 'discuss both views' is not met."
},
{
"text": "Physical education is important because it reduces obesity among young people. / It also improves students' concentration in their other lessons.",
"correct": false,
"why": "Argues that school sport is good, which nobody in the prompt disputes. The question is what it should focus on."
},
{
"text": "Team sports are good because they teach teamwork. / Swimming and yoga are also good because they are healthy.",
"correct": false,
"why": "Both views appear, but neither is developed and there is no position on which should be the focus."
},
{
"text": "Supporters of team games argue that competition teaches students to cooperate under pressure. / However, since most adults stop playing team sports soon after school, I believe the few hours of school sport are better spent on activities students will still do at forty.",
"correct": true,
"why": "Correct. Each view gets its strongest reason, and the second sentence gives the writer's position with the reason that decides it."
}
],
"tip": "In 'discuss both views', each view needs its best reason before you reject it."
},
{
"id": "s2d17-4",
"stage": 2,
"day": 17,
"skill": "scope",
"kind": "free",
"prompt": "Some people believe that eating less meat is the most effective thing an individual can do to fight climate change. To what extent do you agree or disagree?",
"stem": "Write a full plan: thesis, two topic sentences, and for each body a two-step because-chain and one proving example. Notes are fine; the AI judges it with the plan rubric.",
"rubric": {
"ref": "plan",
"traps": [
"'Most effective' is a ranking: the plan must compare eating less meat with other individual actions, such as flying less or giving up a car.",
"'An individual' rules out government policy as the main argument; governments can appear only as context.",
"Health or animal-welfare benefits of eating less meat are off-scope unless tied to climate impact."
],
"band8": "Thesis: I disagree for most people in rich countries, for whom flying or driving less does more, though eating less meat is the most effective step for those who rarely fly or drive. Body 1 (concession): beef has a very high carbon footprint because cattle produce methane and need large areas of land, so a heavy beef eater who switches to plant-based meals makes a real cut; example: replacing beef with beans several times a week. Body 2 (position): emissions are concentrated in a few high-carbon activities, so the most effective action depends on what the individual does most; chain: a single long-haul return flight can produce roughly as much as a year's difference between a meat-heavy and a vegetarian diet, so a frequent flyer gains far more from flying less. Example: a consultant who flies to Asia four times a year cuts more by switching to video calls than by going vegetarian."
},
"tip": "'Most effective' needs a rival. Name the strongest alternative before you plan."
},
{
"id": "s2d18-1",
"stage": 2,
"day": 18,
"skill": "lexis",
"kind": "mcq",
"prompt": "Some people think that young people should take a year off between school and university to work or travel. To what extent do you agree or disagree?",
"stem": "Which version is free of collocation errors?",
"options": [
{
"text": "A gap year spent working lets students widen their horizons and acquire a clearer sense of what they want to study, so fewer drop off in their first year. The money they earn also relieves the financial stress of the years that follow.",
"correct": false,
"why": "One slip: students 'drop out' of a course; 'drop off' means to fall asleep or to decline. 'Widen their horizons' is acceptable."
},
{
"text": "A gap year spent working lets students broaden their horizons and gain a clearer sense of what they want to study, so fewer drop out in their first year. The money they earn also eases the financial pressure of the years that follow.",
"correct": true,
"why": "Correct. Every pairing is standard: 'broaden horizons', 'gain a sense of', 'drop out', 'ease pressure'."
},
{
"text": "A gap year spent working lets students deepen their horizons and make a clearer idea of what they want to study, so fewer quit from their first year. The money they earn also lightens the financial stress of the following years.",
"correct": false,
"why": "Several slips: horizons are broadened, not deepened; you 'form' or 'get' an idea, not 'make' one; 'quit from' is not idiomatic; 'lightens stress' is less natural than 'eases'."
},
{
"text": "A gap year spent working lets students broaden their horizons and gain a clearer sense on what they want to study, so fewer drop out in their first year. The money they earn also eases the financial pressure of the years that follow.",
"correct": false,
"why": "One subtle slip: you gain a sense OF something, not 'on' it. Easy to miss because every other pairing is accurate."
}
],
"tip": "Read each verb, noun and preposition group in isolation: 'a sense on' sounds wrong once it is out of the sentence."
},
{
"id": "s2d18-2",
"stage": 2,
"day": 18,
"skill": "cohesion",
"kind": "order",
"prompt": "Is the growing use of facial recognition cameras by police in public places a positive or negative development?",
"stem": "Reorder the scrambled sentences into a coherent body paragraph. Use the reference words to find the links.",
"options": [
{
"text": "The routine use of facial recognition in public spaces is, on balance, a negative development, because its errors do not fall evenly.",
"correct": false,
"why": "Topic sentence: verdict and reason."
},
{
"text": "These systems learn from large collections of photographs, and where some groups are under-represented in that material, the software tends to match their faces less accurately.",
"correct": false,
"why": "'These systems' refers to facial recognition; it explains why errors are uneven."
},
{
"text": "A 2019 study by the US National Institute of Standards and Technology found that most of the algorithms it tested produced more false matches for some demographic groups than for others, in some cases many times more.",
"correct": false,
"why": "Evidence for the uneven accuracy just described."
},
{
"text": "Each false match means an innocent person may be stopped, questioned or even detained.",
"correct": false,
"why": "'Each false match' picks up the study's false matches and states the human consequence."
},
{
"text": "Because the mistakes cluster in particular communities, the burden of being wrongly suspected clusters there too.",
"correct": false,
"why": "Combines the unevenness (S2, S3) with the consequence (S4): it must come after both."
},
{
"text": "A tool that spreads suspicion this unequally undermines the trust between police and public on which effective policing depends.",
"correct": false,
"why": "'This unequally' points back to the clustering and closes on the verdict."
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
"tip": "Specific nouns repeated with 'these', 'each' or 'the' ('these systems', 'each false match') are the strongest ordering clues."
},
{
"id": "s2d18-3",
"stage": 2,
"day": 18,
"skill": "thesis",
"kind": "mcq",
"prompt": "Some people think that students should be allowed to use artificial intelligence tools to help with their assignments. To what extent do you agree or disagree?",
"stem": "Which concession concedes a genuine point and answers it in a way that supports the writer's position?",
"passage": "Thesis: I agree that students should be allowed to use AI for research and feedback, but not to write any part of the work they submit.",
"options": [
{
"text": "Admittedly, a student allowed to use AI for feedback may be tempted to paste in its sentences, and since teachers cannot yet detect this reliably, a complete ban on AI for assignments is the only safe and fair rule.",
"correct": false,
"why": "Concedes and then adopts a total ban, the opposite of the thesis."
},
{
"text": "Admittedly, AI tools can give inaccurate feedback, but they are improving so quickly that they will soon be completely reliable.",
"correct": false,
"why": "The answer is a prediction, not a reason, and it does nothing to defend the line the thesis draws between feedback and writing."
},
{
"text": "Admittedly, a student who uses AI only for feedback may still be tempted to paste in its suggested sentences, but that is an argument for checking submitted work, not for denying every student a useful tutor.",
"correct": true,
"why": "Correct. It grants a real risk of the writer's own proposal and answers it with a reason that keeps the line where the thesis drew it."
},
{
"text": "Admittedly, some teachers welcome AI and others oppose it, so it is hard to say who is right.",
"correct": false,
"why": "Reports a disagreement and then hedges. It concedes nothing specific and weakens the position."
}
],
"tip": "Answer a concession with a reason, not a forecast or a shrug."
},
{
"id": "s2d18-4",
"stage": 2,
"day": 18,
"skill": "development",
"kind": "free",
"prompt": "Some people believe that children who grow up in the countryside have a better start in life than those who grow up in cities. To what extent do you agree or disagree?",
"stem": "Write a full plan: thesis, two topic sentences, and for each body a two-step because-chain and one proving example. Notes are fine; the AI judges it with the plan rubric.",
"rubric": {
"ref": "plan",
"traps": [
"'A better start in life' is broader than health: education, opportunity and social development all count, and a plan built on fresh air alone is thin.",
"It is a comparison: each body must say why one setting is better than the other, not just describe one.",
"Drifting into adult life (jobs, house prices for parents) instead of childhood and its effect on the child's later chances."
],
"band8": "Thesis: I disagree for most children: a rural childhood offers more freedom and space, but cities give a better start because they concentrate the schools, activities and role models that widen a child's options. Body 1 (concession): rural children roam with less supervision, so they build independence and physical confidence early; example: a ten-year-old who cycles alone to a friend's farm learns to judge risk in a way a city child escorted everywhere does not. Body 2 (position): specialist teaching and activities need a large population to be viable, so a city child can reach a chess club, a coding course or a youth orchestra by bus; chain: early exposure reveals talents, so city children discover more of them in time to develop them. Example: a rural secondary school too small to offer physics as a separate subject, so a pupil with an aptitude for it never finds out."
},
"tip": "A 'better than' prompt needs a comparison in every body, not a description of one side."
},
{
"id": "s2d19-1",
"stage": 2,
"day": 19,
"skill": "cohesion",
"kind": "mcq",
"prompt": "Some people think that cities should charge tourists a tax for every night they stay. To what extent do you agree or disagree?",
"stem": "Which diagnosis would an examiner agree with?",
"passage": "(1) A nightly tourist tax is a fair way to make visitors pay for the services they use. (2) Firstly, tourists use public transport, rubbish collection and street cleaning, which residents fund through local taxes. (3) Secondly, a small charge per night does not discourage most visitors. (4) Moreover, the money can be used to repair historic buildings. (5) Furthermore, Amsterdam charges one of the highest tourist taxes in Europe. (6) In conclusion, a tourist tax is a good idea.",
"options": [
{
"text": "Task Response is strong, because every sentence supports the tax; the only problem is cohesion, which would improve if 'Firstly' and 'Secondly' were replaced with less common linkers such as 'To begin with' and 'Additionally'.",
"correct": false,
"why": "Swapping one label for another leaves the list intact, and TR is not strong: S3 and S4 are new points rather than steps, and S5 proves only that the tax exists."
},
{
"text": "Each sentence is a separate claim stapled on with a list linker: S2 starts the fairness argument but never shows the tax matches what tourists use, S3 and S4 open new points, S5 proves only that a tax exists, and S6 restates.",
"correct": true,
"why": "Correct. Cohesion and development fail together here: the linkers are mechanical because there is no chain for them to connect. Build the chain and most linkers disappear."
},
{
"text": "The paragraph is off-scope, because S2 discusses residents' local taxes rather than tourists.",
"correct": false,
"why": "Mentioning residents' taxes is how the fairness argument works: tourists use services that residents pay for. It is on scope."
},
{
"text": "The content is strong; it simply needs a more specific example than Amsterdam, such as the exact amount the city raises each year.",
"correct": false,
"why": "A revenue figure would still not show the tax matching tourists' use of services. The problem is the structure, not the precision of S5."
}
],
"tip": "If your paragraph needs 'Firstly' and 'Secondly', it is probably a list of points, not an argument."
},
{
"id": "s2d19-2",
"stage": 2,
"day": 19,
"skill": "development",
"kind": "mcq",
"prompt": "Some people think that governments should pay parents to stay at home and look after their young children. To what extent do you agree or disagree?",
"stem": "Which change best repairs the chain from S2 to S3?",
"passage": "(1) Paying parents to stay at home would harm the economy. (2) Many parents would stop working. (3) Therefore, the country would become poorer.",
"options": [
{
"text": "Add after S2: 'In Finland, for instance, parents can receive a home care allowance until their youngest child turns three.'",
"correct": false,
"why": "Proves the policy exists, not that it harms the economy. An example must show the effect, not just the scheme."
},
{
"text": "Add after S2: 'This would be very bad for the country, and many economists are worried about it.'",
"correct": false,
"why": "Assertion plus vague authority. It adds emphasis, not a causal step."
},
{
"text": "Add after S2: 'Childcare costs have risen sharply in the last decade, so many families are already struggling to pay them, and some parents find that working barely covers the cost of a nursery place.'",
"correct": false,
"why": "Points the other way: rising childcare costs are a reason FOR the policy. It also has no link to S3."
},
{
"text": "Add after S2: 'Parents, still mostly mothers, who leave work for several years lose skills and contacts, so many return to lower-paid jobs or not at all, and the economy loses years of experienced work.'",
"correct": true,
"why": "Correct. It explains why a temporary break causes lasting loss, which is what turns 'parents stop working' into 'the country becomes poorer'."
}
],
"tip": "A chain breaks where a reader could ask 'so what?'. Answer that question in the next sentence."
},
{
"id": "s2d19-3",
"stage": 2,
"day": 19,
"skill": "scope",
"kind": "mcq",
"prompt": "More and more students are choosing to go to university in another country. Do the advantages of this outweigh the disadvantages for the students themselves?",
"stem": "Which pair of topic sentences answers the exact question?",
"options": [
{
"text": "Studying abroad forces students to manage money, paperwork and a new language alone, which builds independence quickly. / Against this, the cost often leaves them with debts that limit their choices for years, though for most the career advantage outweighs it.",
"correct": true,
"why": "Correct. Both sentences are about the students, the second weighs a real disadvantage against the advantage, and the verdict is clear."
},
{
"text": "International students pay much higher fees than local students, which helps to fund research and facilities at the universities that accept them. / However, large numbers of them can push up rents in university towns, making housing harder to find for local residents.",
"correct": false,
"why": "Both points concern host universities and towns. The prompt limits the question to the students themselves."
},
{
"text": "Students who study abroad improve their language skills. / They also experience a new culture and make international friends.",
"correct": false,
"why": "On scope but one-sided and list-like: with no disadvantage, nothing is weighed, so 'outweigh' is not answered."
},
{
"text": "Studying abroad helps students find better jobs in the future. / Graduates with foreign degrees are often preferred by employers.",
"correct": false,
"why": "The second sentence restates the first, so the plan has one idea and no disadvantage to weigh."
}
],
"tip": "'Outweigh' needs both sides on the scale and a verdict on which is heavier."
},
{
"id": "s2d19-4",
"stage": 2,
"day": 19,
"skill": "scope",
"kind": "free",
"prompt": "Politicians increasingly communicate with voters directly through social media rather than through journalists. Do the advantages of this outweigh the disadvantages for voters?",
"stem": "Write a full plan: thesis, two topic sentences, and for each body a two-step because-chain and one proving example. Notes are fine; the AI judges it with the plan rubric.",
"rubric": {
"ref": "plan",
"traps": [
"The key change is bypassing JOURNALISTS: the plan must deal with what is gained or lost when no reporter asks follow-up questions, not with social media in general.",
"'For voters', not for politicians: easier campaigning or cheaper advertising matters only if it changes what voters receive.",
"Listing advantages and disadvantages without a verdict on which outweighs."
],
"band8": "Thesis: the disadvantages outweigh the advantages, because voters gain access but lose scrutiny. Body 1 (advantage): direct posts let voters hear a politician's own words rather than an edited clip, so they can judge tone and priorities for themselves; example: a candidate explains a housing policy in a ten-minute video that no news bulletin would run in full. Body 2 (disadvantage, decisive): without a journalist, nobody asks the follow-up question, so claims go unchallenged and voters receive the message the politician wants rather than the facts they need; chain: unchallenged claims spread faster than corrections, so voters decide on promises that were never tested. Example: a minister announces 'thousands of new nurses' online without saying the figure counts part-time staff, a detail an interviewer would have raised."
},
"tip": "Find the words that make this prompt different from a general one ('rather than through journalists') and build your plan on them."
},
{
"id": "s2d20-1",
"stage": 2,
"day": 20,
"skill": "relevance",
"kind": "mcq",
"prompt": "Some people think that governments should spend more money on teaching science than on other subjects. To what extent do you agree or disagree?",
"stem": "The writer disagrees. In which sentence does the paragraph begin to drift?",
"passage": "(1) Governments should not favour science over other subjects, because the problems science is meant to solve also require skills that other subjects teach. (2) Climate change, for instance, is a scientific problem whose solutions depend on persuading voters, negotiating between countries and changing habits. (3) These are skills developed in history, languages and economics rather than in a laboratory. (4) An engineer who designs a cheaper solar panel achieves little if no one can explain to a town why it should be installed. (5) Science teaching is also improving, with more schools using practical experiments rather than textbooks. (6) Students who do experiments understand concepts more deeply and remember them for longer. (7) A balanced curriculum therefore produces scientists who can use what they know.",
"options": [
{
"text": "Sentence 4",
"correct": false,
"why": "A vivid illustration of S2 and S3: the engineer needs persuasion skills that science lessons do not teach. On the claim."
},
{
"text": "Sentence 5",
"correct": true,
"why": "Correct. How science is taught is a different issue from whether science deserves more money than other subjects. The subject quietly changes from 'other subjects matter' to 'science lessons are improving'."
},
{
"text": "Sentence 6",
"correct": false,
"why": "Continues the drift that S5 began."
},
{
"text": "Sentence 7",
"correct": false,
"why": "Returns to the claim, which makes the drift easy to overlook, but it does not repair S5 and S6."
}
],
"tip": "A drift often starts with a sentence that keeps the prompt's keyword ('science') but changes the question."
},
{
"id": "s2d20-2",
"stage": 2,
"day": 20,
"skill": "cohesion",
"kind": "order",
"prompt": "Some people believe that the rise of working from home will make city centres less important. To what extent do you agree or disagree?",
"stem": "Reorder the scrambled sentences into a coherent body paragraph. Use the reference words to find the links.",
"options": [
{
"text": "City centres will lose their role as places of routine work, but not their role as places people choose to visit.",
"correct": false,
"why": "Topic sentence: a partial agreement with a clear line."
},
{
"text": "Office workers who now come in two or three days a week no longer need a sandwich shop beside their desk every day.",
"correct": false,
"why": "Illustrates the first half: the loss of routine work."
},
{
"text": "The businesses that depended on that daily trade, from dry cleaners to lunch bars, are the ones closing.",
"correct": false,
"why": "'That daily trade' refers back to the office workers' everyday spending."
},
{
"text": "What remains draws people for a reason a home cannot supply: theatres, specialist shops and restaurants depend on bringing many strangers together in one place.",
"correct": false,
"why": "'What remains' only makes sense after the closures; it turns to the second half of the claim."
},
{
"text": "That draw does not weaken when office attendance falls; if anything, workers with more free weekday hours may use it more.",
"correct": false,
"why": "'That draw' picks up the attraction just described."
},
{
"text": "The centre's future, then, lies in being a destination rather than a commute.",
"correct": false,
"why": "'Then' signals the conclusion and echoes both halves of the topic sentence."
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
"tip": "'What remains', 'that draw' and 'then' are signposts built from content: they cannot move without breaking the sense."
},
{
"id": "s2d20-3",
"stage": 2,
"day": 20,
"skill": "thesis",
"kind": "mcq",
"prompt": "Some people think that workers should be able to choose when to retire, rather than having a fixed retirement age. To what extent do you agree or disagree?",
"stem": "Which concession concedes a real point and keeps the position intact?",
"passage": "Thesis: I agree, provided the age at which the state pension begins stays fixed, so that flexibility does not become pressure to work longer.",
"options": [
{
"text": "It could be argued that without a fixed age, employers would push older staff out early; yet that risk exists under fixed ages too, and discrimination law is the right tool against it.",
"correct": true,
"why": "Correct. It grants a genuine objection and answers it with a reason, so flexibility survives as the writer's position."
},
{
"text": "It could be argued that without a fixed age, employers would push older staff out early, and this risk is serious enough to keep the current system.",
"correct": false,
"why": "Concedes and then accepts the conclusion of the other side: the position flips."
},
{
"text": "It could be argued that without a fixed age, some people would keep working well into their seventies, which many would welcome.",
"correct": false,
"why": "Not a concession at all: it states an advantage of the writer's own view. A concession must grant something to the other side."
},
{
"text": "It could be argued that flexible retirement benefits some workers, such as those in office jobs, far more than others; nevertheless, it remains, overall, an idea with both strengths and weaknesses.",
"correct": false,
"why": "Raises a real point and then retreats into a hedge, losing the position the thesis stated."
}
],
"tip": "Check what your concession grants: if it grants nothing to the other side, it is not a concession."
},
{
"id": "s2d20-4",
"stage": 2,
"day": 20,
"skill": "example",
"kind": "free",
"prompt": "Some people think that international sports competitions bring countries closer together. Others believe they create tension between nations. Discuss both views and give your own opinion.",
"stem": "Write a full plan: thesis, two topic sentences, and for each body a two-step because-chain and one proving example. Notes are fine; the AI judges it with the plan rubric.",
"rubric": {
"ref": "plan",
"traps": [
"The question is about relations between COUNTRIES, so benefits to athletes, host-city economies or fans' enjoyment are off-scope.",
"Examples of tension must be tension between nations, such as diplomatic disputes or boycotts, not violence between club supporters.",
"A vague verdict ('it depends on the event') without saying which effect is stronger or under what conditions."
],
"band8": "Thesis: such competitions mostly reflect relations that already exist rather than changing them; they soften hostility only when governments are already looking for a way to do so. Body 1 (closer together): shared events give rivals a low-risk reason to make contact, so diplomacy can follow; example: 'ping-pong diplomacy' in 1971, when the US table tennis team's visit to China preceded President Nixon's visit in 1972. Body 2 (tension): competition turns national pride into a contest with winners and losers, so existing rivalries are dramatised; example: the US-led boycott of the 1980 Moscow Olympics and the Soviet-led boycott of Los Angeles in 1984, which carried Cold War hostility into sport. Opinion: in both cases the politics came first, so sport amplifies relations rather than creating them."
},
"tip": "Test each example: does it show two COUNTRIES getting closer or further apart?"
},
{
"id": "s2d21-1",
"stage": 2,
"day": 21,
"skill": "scope",
"kind": "mcq",
"prompt": "In many countries, the number of people living alone is increasing. Why is this happening? What effects does this have on the people who live alone?",
"stem": "This is the writer's 'effects' paragraph. Which diagnosis would an examiner agree with?",
"passage": "(1) The rise in single-person households is reshaping housing markets. (2) Because each person living alone occupies a whole dwelling, demand for homes rises faster than the population itself. (3) Developers respond by building more studios and one-bedroom flats, which earn them more per square metre than family homes. (4) In a city where a fifth of adults live alone, a family looking for a three-bedroom home may find that new developments offer almost none. (5) Some of these residents may also feel lonely. (6) Housing policy will therefore need to adapt to this trend.",
"options": [
{
"text": "Well developed but on the wrong question: S1 to S4 and S6 describe effects on housing markets and families seeking homes, not on people who live alone. S5 is the only on-scope sentence, and it is a bare mention.",
"correct": true,
"why": "Correct. A fluent, well-chained paragraph about a neighbouring question is the classic trap. Effects on the people themselves (the cost of living alone, isolation, independence) are what the prompt asks for."
},
{
"text": "Band 8 for Task Response: the chain from S2 to S3 is clear, S4 is a specific and realistic scenario, and S6 draws a conclusion. The only weakness is lexical, as 'trend' and 'households' are slightly general.",
"correct": false,
"why": "Overrates it. The chain is good, but it is a chain about the wrong subject."
},
{
"text": "The effects question is addressed, because S5 mentions loneliness; the paragraph would simply be stronger with more detail on it.",
"correct": false,
"why": "A near miss. One undeveloped sentence is a mention, not an answer: a part covered like this counts as barely addressed, which caps Task Response."
},
{
"text": "S4 is the main weakness because it is hypothetical; a real statistic about a named city would fix the paragraph.",
"correct": false,
"why": "Misattributes. A real statistic would still be about housing markets. The paragraph needs a different subject, not better evidence."
}
],
"tip": "After writing a paragraph, put a finger on the prompt's 'for whom' and check every sentence is about that group."
},
{
"id": "s2d21-2",
"stage": 2,
"day": 21,
"skill": "relevance",
"kind": "multi",
"prompt": "Some people think that the main benefit of learning a foreign language is to improve job prospects. To what extent do you agree or disagree?",
"stem": "The writer disagrees. Which sentences should be cut? Select all that apply.",
"passage": "(1) The main benefit of a foreign language is not a better job but direct access to how other people think. (2) A translated novel or news report has already been filtered through someone else's choices. (3) A reader of Spanish can follow a Mexican election in the words Mexican voters and politicians use, rather than through a foreign correspondent's summary. (4) Bilingual children have also been reported to perform better in some memory tests, which is why many parents now send them to language classes from the age of three. (5) Admittedly, a second language can raise a salary, but only in the minority of jobs that actually require it. (6) Machine translation is improving quickly and may soon make language learning unnecessary. (7) Understanding, rather than income, is therefore the benefit most learners actually receive.",
"options": [
{
"text": "Sentence 2",
"correct": false,
"why": "The first step: translation filters meaning, which is why direct access matters. Keep."
},
{
"text": "Sentence 3",
"correct": false,
"why": "The example of direct access in action. Keep."
},
{
"text": "Sentence 4",
"correct": true,
"why": "A third benefit, added without weighing, which then drifts to why parents choose early classes. In a 'main benefit' paragraph it dilutes the ranking, because the writer never says whether it matters more or less than understanding. Cut."
},
{
"text": "Sentence 5",
"correct": false,
"why": "A concession that answers 'main': it grants the job benefit and then limits it. Essential to the position. Keep."
},
{
"text": "Sentence 6",
"correct": true,
"why": "Argues that language learning may become unnecessary, which undermines the writer's own claim and answers a different question. Cut."
},
{
"text": "Sentence 7",
"correct": false,
"why": "The conclusion returns to 'main benefit'. Keep."
}
],
"tip": "In a 'main' paragraph, every extra benefit you mention must be ranked, or it weakens your ranking."
},
{
"id": "s2d21-3",
"stage": 2,
"day": 21,
"skill": "scope",
"kind": "mcq",
"prompt": "In some cities, the number of people who cycle to work has risen sharply. Why is this? What can governments do to encourage even more people to cycle?",
"stem": "Which topic-sentence pair answers both questions on exact scope with two distinct ideas?",
"options": [
{
"text": "Cycling to work has many health benefits, such as lowering the risk of heart disease, and it also saves commuters money on fuel and parking. / It is also good for the environment because, unlike driving, it produces no exhaust emissions at all and takes up far less road space.",
"correct": false,
"why": "Benefits of cycling, not reasons for the RISE, and the second question is never answered."
},
{
"text": "The rise has come mostly in cities that built protected lanes, which made cycling feel safe for ordinary commuters. / To reach those still driving, governments could subsidise electric bikes, since for many suburban commuters distance, not danger, is now the obstacle.",
"correct": true,
"why": "Correct. Each question gets its own answer, the second targets the people not yet cycling ('even more'), and the two ideas are distinct."
},
{
"text": "People cycle more because petrol prices have risen and they want to save money. / Governments should therefore lower petrol prices so that commuting becomes affordable again.",
"correct": false,
"why": "The trap answer: the solution would make driving cheaper and so reduce cycling. It answers the second question backwards."
},
{
"text": "The rise in cycling is mainly due to better infrastructure. / Governments should therefore build even better infrastructure.",
"correct": false,
"why": "On scope, but the second sentence repeats the first, and neither names a mechanism or a group, so the plan has one vague idea."
}
],
"tip": "With two questions, check that your answer to the second does not undo your answer to the first."
},
{
"id": "s2d21-4",
"stage": 2,
"day": 21,
"skill": "thesis",
"kind": "free",
"prompt": "Some people think that it is the responsibility of governments to make sure that people have a healthy diet. Others believe individuals should be responsible for what they eat. Discuss both views and give your own opinion.",
"stem": "Write a full plan: thesis, two topic sentences, and for each body a two-step because-chain and one proving example. Notes are fine; the AI judges it with the plan rubric.",
"rubric": {
"ref": "plan",
"traps": [
"'Make sure' is a strong claim: no government can guarantee anyone's diet, so the plan must decide what government responsibility realistically means (shaping the food environment) as opposed to control.",
"Discussing whether healthy diets matter, which nobody disputes, instead of who is responsible.",
"Concluding that both share responsibility without saying how it is divided or which carries more."
],
"band8": "Thesis: individuals are responsible for their choices, but governments are responsible for the conditions in which those choices are made, and that second responsibility is greater because it shapes everyone at once. Body 1 (individual view): adults have the information and the right to decide what they eat, so state control would be paternalistic and unworkable; example: no law could stop someone buying three cakes at a bakery. Body 2 (government view and my position): cheap, heavily marketed processed food makes the unhealthy option the default, so personal willpower competes with an entire food system; chain: changing defaults changes behaviour across a population without removing choice; example: after the UK announced its soft drinks levy, which took effect in 2018, many manufacturers cut the sugar in their drinks, so people consumed less sugar without having to choose differently."
},
"tip": "When a prompt uses an absolute ('make sure'), define what you will defend before you choose a side."
},
{
"id": "s2d22-1",
"stage": 2,
"day": 22,
"skill": "example",
"kind": "mcq",
"prompt": "Some people think that the spread of English as a global language is a threat to other languages. To what extent do you agree or disagree?",
"stem": "The writer's claim is below. Which example would best prove it?",
"passage": "Claim: English threatens smaller languages mainly when parents stop passing them on, because they judge English more useful for their children's future.",
"options": [
{
"text": "English is now an official language in more than fifty countries and is the most widely studied foreign language in the world, taught in schools on every continent.",
"correct": false,
"why": "Proves how far English has spread, not that its spread causes parents to abandon another language."
},
{
"text": "Many Aboriginal languages in Australia have declined sharply since colonisation, and dozens now have only a handful of elderly speakers, if any at all, while many of their grandchildren grow up speaking English or Kriol as their only language at home.",
"correct": false,
"why": "The strongest distractor: real and about language loss, but the main causes were colonial policies, including the removal of children from their families, not parents freely choosing English as more useful. Right effect, wrong cause."
},
{
"text": "Imagine a family on a small Pacific island where English is the language of secondary school and government jobs: the parents speak only English to their children, and within a generation the grandchildren cannot talk to their grandparents.",
"correct": true,
"why": "Correct. A hypothetical, but it contains the claim's exact mechanism (a parental choice driven by English's usefulness) and its effect (the language is not passed on)."
},
{
"text": "In the Philippines, many young people speak excellent English and use it in call-centre jobs that serve customers in the United States and elsewhere.",
"correct": false,
"why": "Shows English bringing jobs, which supports the parents' reasoning, but not that any other language is being lost; most of these workers remain multilingual."
}
],
"tip": "For each example ask: same cause, same effect? A real example with the wrong cause is weaker than a precise hypothetical."
},
{
"id": "s2d22-2",
"stage": 2,
"day": 22,
"skill": "development",
"kind": "mcq",
"prompt": "Some people say that the only way to protect endangered species is to ban hunting completely. To what extent do you agree or disagree?",
"stem": "The writer disagrees. Which diagnosis would an examiner agree with?",
"passage": "(1) A total hunting ban is not the only way to protect endangered species, and in some places it is not even the most effective. (2) Where hunting is tightly regulated, the fees paid by foreign hunters can give local communities a financial reason to protect wildlife rather than poach it. (3) Namibia's communal conservancies, for example, earn income from wildlife, including licensed trophy hunting, and populations of several species have recovered in those areas. (4) In addition, habitat loss is the biggest threat to most endangered species. (5) Forests are being cleared for farming at an alarming rate in many tropical countries. (6) So protecting habitats matters more than banning hunting.",
"options": [
{
"text": "S1 to S3 is developed and well supported; S4 to S6 bolt on a relevant second idea that is only asserted, and S6 quietly changes the claim from 'not the only way' to a ranking.",
"correct": true,
"why": "Correct. Habitat protection is a fair alternative to a ban, but here it is a list item with no chain, and its conclusion answers a different question. Cut it or give it its own paragraph."
},
{
"text": "S3 undermines the paragraph because trophy hunting is unethical, so an examiner would penalise the writer's position.",
"correct": false,
"why": "Examiners judge how well a position is argued, not whether they share it. A documented example used precisely is a strength."
},
{
"text": "S4 to S6 are off-topic because habitat loss has nothing to do with hunting, so they introduce a separate issue that the prompt does not ask about and should be deleted.",
"correct": false,
"why": "Overstated. Habitat protection is an alternative way to protect species, so it does bear on 'only'. The fault is that it is undeveloped and shifts the claim, not that it is irrelevant."
},
{
"text": "Band 8: two reasons are better than one, since examiners reward a range of ideas, and 'In addition' links them clearly while S6 gives the paragraph a firm conclusion.",
"correct": false,
"why": "Overrates it. A second reason that is only asserted thins the paragraph, and 'In addition' labels the join rather than connecting the ideas."
}
],
"tip": "One idea per paragraph, fully developed, beats two ideas when one is only asserted."
},
{
"id": "s2d22-3",
"stage": 2,
"day": 22,
"skill": "cohesion",
"kind": "mcq",
"prompt": "Some people believe that governments should fund theatres and orchestras. Others think the arts should pay for themselves. Discuss both views and give your own opinion.",
"stem": "Which version manages cohesion so that it is barely noticed?",
"options": [
{
"text": "Without subsidy, a theatre must stage whatever sells, such as familiar musicals with celebrity casts. Conversely, new writing rarely survives, because audiences hesitate to pay full price for a play no one has heard of. Hence, a public grant absorbs this risk. Notwithstanding, many plays now treated as classics began as gambles.",
"correct": false,
"why": "'Conversely' signals an opposite where the second sentence is a consequence, and 'Notwithstanding' is used without an object and in the wrong sense. Sophisticated linkers used wrongly are a Band 6 to 7 feature."
},
{
"text": "Without subsidy, a theatre must stage whatever sells, which in practice means familiar musicals and celebrity casts. New writing rarely survives on those terms, because audiences hesitate to pay full price for a play no one has heard of. A modest public grant absorbs part of that risk, letting a theatre stage an unknown playwright alongside its hits. Many plays now seen as classics began as exactly such gambles.",
"correct": true,
"why": "Correct. 'On those terms', 'that risk' and 'such gambles' carry each link through content, so the reader follows the argument without noticing the joins."
},
{
"text": "Without subsidy, a theatre must stage whatever sells. This means that it rarely stages new writing, which audiences hesitate to pay for. This is where a public grant helps, since it absorbs it. This explains why many classics began as gambles, as plays that audiences at first did not want to see.",
"correct": false,
"why": "'It absorbs it' leaves the second 'it' with no clear referent, and the final 'This' does not explain what follows. Reference is the right tool, but here it is vague."
},
{
"text": "Firstly, without subsidy, a theatre must stage whatever sells, which in practice means familiar musicals and celebrity casts. Secondly, new writing rarely survives on those terms, because audiences hesitate to pay full price for a play no one has heard of. Therefore, a public grant is needed to absorb part of that risk for the theatre. Finally, it should be noted that many plays now treated as classics began as gambles.",
"correct": false,
"why": "The content is good and 'on those terms' is a real link, but 'Firstly', 'Secondly' and 'Finally' label the steps of a chain as if they were separate points. Noticeable, so Band 7."
}
],
"tip": "The best links are noun phrases that sum up the last idea: 'that risk', 'such gambles'."
},
{
"id": "s2d22-4",
"stage": 2,
"day": 22,
"skill": "scope",
"kind": "free",
"prompt": "In some countries, governments are encouraging older people to move out of large family homes into smaller properties. Why are governments doing this? Is it a positive or negative development for older people?",
"stem": "Write a full plan: thesis, two topic sentences, and for each body a two-step because-chain and one proving example. Notes are fine; the AI judges it with the plan rubric.",
"rubric": {
"ref": "plan",
"traps": [
"The first question asks why GOVERNMENTS are doing this (housing shortages, under-occupied homes, care costs), not why older people might want to move.",
"The verdict is for OLDER PEOPLE, not for young families or the housing market, even though the policy mainly aims to help those groups.",
"'Encouraging' is not forcing: arguing against compulsory moves attacks a policy the prompt does not describe."
],
"band8": "Thesis: governments are doing it mainly to free up family-sized homes during housing shortages, and for older people it is positive only when the move is to suitable housing within their existing community. Body 1 (why): many large homes are occupied by one or two older people after their children leave, while young families crowd into small rentals, so encouraging moves increases the supply of family homes without new building; example: a tax break on the sale of a family home for over-65s who move to a smaller property. Body 2 (verdict for older people): a smaller, accessible home is cheaper to heat and safer to live in, so both bills and the risk of falls drop; but a move away from neighbours and familiar services can cause isolation, which harms health more than stairs do; example: a widow who moves from a three-storey house to a ground-floor flat in the same village gains, while one who moves to a development across the city loses her support network."
},
"tip": "When a policy is meant to help one group, the 'for whom' in the question is often a different group."
},
{
"id": "s2d23-1",
"stage": 2,
"day": 23,
"skill": "scope",
"kind": "mcq",
"prompt": "Many people believe that video games harm children's social development. To what extent do you agree or disagree?",
"stem": "Which pair of topic sentences stays on the prompt's exact scope?",
"options": [
{
"text": "Many popular games are played with friends online, so for a shy child they can be a way into conversation. / The harm comes when gaming replaces, rather than adds to, the face-to-face play in which children learn to read faces and settle disputes.",
"correct": true,
"why": "Correct. Both sentences are about social development, they make distinct points, and together they draw a precise line for a 'partly agree' position."
},
{
"text": "Children who spend hours gaming exercise less and are therefore more likely to become overweight as they grow older. / Long sessions in front of a screen also strain their eyes and disturb their sleep, so they may struggle to concentrate in lessons the following morning.",
"correct": false,
"why": "The obvious idea, and it is off-scope: these are effects on physical health, not social development."
},
{
"text": "Violent games can make some children more aggressive in the way they behave towards others. / Games can also be addictive, so children neglect their homework and fall behind at school.",
"correct": false,
"why": "The first sentence is arguably about social behaviour, but the second drifts to schoolwork, so only half the plan is on scope."
},
{
"text": "Video games are now a huge global industry worth billions of dollars every year. / Many children play them every day, especially at weekends.",
"correct": false,
"why": "Proves popularity, which is not an argument about social development either way."
}
],
"tip": "When the obvious idea comes instantly, check whether it is about the prompt's exact outcome."
},
{
"id": "s2d23-2",
"stage": 2,
"day": 23,
"skill": "development",
"kind": "mcq",
"prompt": "Some people believe that unpaid internships are a good way for young people to start their careers. To what extent do you agree or disagree?",
"stem": "Which repair fixes the chain AND keeps it on the prompt's scope?",
"passage": "(1) Unpaid internships are not a good way for most young people to start a career. (2) Not everyone can afford to work for free. (3) This means they are bad for society.",
"options": [
{
"text": "Add after S2: 'Employers benefit from free labour, which lets them cut costs and avoid hiring paid entry-level staff, and some companies rely on a rotating supply of interns to do work that should be properly paid.'",
"correct": false,
"why": "Shifts the subject to employers. It could become relevant by showing that fewer paid entry jobs hurt young people, but as written it changes whose interests are discussed."
},
{
"text": "Replace S3 with: 'A graduate whose parents can house her in the capital can accept one, while an equally able graduate from a distant town cannot, so internships filter young people by family wealth rather than talent.'",
"correct": true,
"why": "Correct. It supplies the mechanism (who can afford to work unpaid), names the group the prompt asks about, and ends on young people, not 'society'."
},
{
"text": "Replace S3 with: 'This means they are bad for the economy, because talented people are wasted when they cannot get started and the country loses their skills over time.'",
"correct": false,
"why": "Repairs the chain towards the economy, a neighbouring question. The prompt asks whether internships are a good start for young people."
},
{
"text": "Add after S2: 'Many students already have to work in cafes and supermarkets to pay for their studies.'",
"correct": false,
"why": "A related fact with no link to internships or to starting a career."
}
],
"tip": "When you repair a chain, check where it ends: it must land on the prompt's group, not a bigger one."
},
{
"id": "s2d23-3",
"stage": 2,
"day": 23,
"skill": "cohesion",
"kind": "order",
"prompt": "Some people believe that charities should give priority to helping people in their own country rather than people abroad. To what extent do you agree or disagree?",
"stem": "Reorder the scrambled sentences into a coherent body paragraph. Use the reference words to find the links.",
"options": [
{
"text": "Charities that give priority to people at home usually do less good with each donation than those that work abroad.",
"correct": false,
"why": "Topic sentence: the writer disagrees and names the criterion (good done per donation)."
},
{
"text": "The reason lies in what the same sum can buy in different places.",
"correct": false,
"why": "'The reason' only makes sense after a claim that needs one."
},
{
"text": "Money that would buy a few hours of a social worker's time in a wealthy country can pay for insecticide-treated bed nets for dozens of families where malaria is common.",
"correct": false,
"why": "Makes 'what the same sum can buy' concrete."
},
{
"text": "Such nets are among the most cost-effective health measures known: charity evaluators estimate that distributing them saves a child's life for a few thousand dollars.",
"correct": false,
"why": "'Such nets' refers back to the bed nets."
},
{
"text": "No programme in a country whose basic health needs are already met saves lives that cheaply.",
"correct": false,
"why": "'That cheaply' points back to the cost just given."
},
{
"text": "A charity that keeps its focus at home is therefore choosing familiarity over impact, however natural that choice may feel.",
"correct": false,
"why": "Conclusion: 'therefore' draws the consequence and returns to the claim."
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
"tip": "With few linkers to help, look for words that only make sense after something: 'the reason', 'such nets', 'that cheaply'."
},
{
"id": "s2d23-4",
"stage": 2,
"day": 23,
"skill": "thesis",
"kind": "free",
"prompt": "Some people think that governments should spend money on finding cures for rare diseases that affect very few people. Others believe this money should be spent on more common illnesses. Discuss both views and give your own opinion.",
"stem": "Write a full plan: thesis, two topic sentences, and for each body a two-step because-chain and one proving example. Notes are fine; the AI judges it with the plan rubric.",
"rubric": {
"ref": "plan",
"traps": [
"The issue is GOVERNMENT money, so the plan must say why the state, rather than drug companies or charities, should or should not fund rare-disease research.",
"'Both are important' is not a position: the opinion must say how limited money should be divided or which comes first.",
"Describing the suffering of patients with rare diseases without addressing the cost to the far larger number with common illnesses."
],
"band8": "Thesis: most public money should go to common illnesses, but governments should still fund some rare-disease research, because no one else will and it often advances the treatment of common diseases. Body 1 (common illnesses): money spent on conditions such as diabetes or heart disease helps millions, so each pound prevents more suffering; example: a screening programme for high blood pressure that prevents thousands of strokes. Body 2 (rare diseases and my position): drug companies avoid rare diseases because the market is too small to recover their costs, so without public funding these patients have no prospect of treatment; chain: research into rare genetic conditions reveals how the body works, so it can feed into treatments for common diseases; example: research on a rare inherited form of very high cholesterol revealed how the body clears cholesterol from the blood, knowledge that underpins the cholesterol-lowering drugs now taken by millions."
},
"tip": "Name the opportunity cost: every pound spent on one group is a pound not spent on the other."
},
{
"id": "s2d24-1",
"stage": 2,
"day": 24,
"skill": "thesis",
"kind": "mcq",
"prompt": "What practical skills are most important for young people to learn today? Who should be responsible for teaching these skills?",
"stem": "Which diagnosis would an examiner agree with?",
"passage": "(1) Young people today need a wide range of practical skills to cope with adult life. (2) Cooking allows them to eat healthily on a budget, while managing money helps them avoid debt. (3) Basic repairs, such as fixing a bicycle or a leaking tap, also save them money. (4) In addition, skills like time management and communication are increasingly valued by employers. (5) Both schools and parents have an important role to play in teaching these skills. (6) If they work together, young people will be well prepared for the future.",
"options": [
{
"text": "Task Response is adequate because it names specific skills with a benefit for each and mentions both schools and parents; the main weakness is the repeated use of the word 'skills' in four sentences.",
"correct": false,
"why": "Overrates it. Naming skills is not ranking them, and mentioning both possible teachers is not deciding who is responsible."
},
{
"text": "The main problem is S4: time management and communication are not practical skills, so the sentence is off-topic.",
"correct": false,
"why": "A fair minor point, but it misses the bigger failure: even with S4 removed, neither question gets an answer."
},
{
"text": "Neither question is fully answered: S2 to S4 list five skills without saying which matter most or why, and S5 and S6 hedge on responsibility instead of deciding who should teach which skill.",
"correct": true,
"why": "Correct. 'Most important' asks for a ranking with reasons, and 'who should be responsible' asks for a decision. A list and a hedge are the two moves that cap TR at 6."
},
{
"text": "The ideas are fine, but the paragraph needs examples from real countries to support each skill.",
"correct": false,
"why": "Examples would not create the missing ranking or decision. Support cannot rescue a paragraph that has not taken a position."
}
],
"tip": "'Most important' and 'who should' are demands for a decision. Lists and 'both' are not decisions."
},
{
"id": "s2d24-2",
"stage": 2,
"day": 24,
"skill": "relevance",
"kind": "multi",
"prompt": "Some people believe that governments should limit the number of hours young people can spend on social media each day. To what extent do you agree or disagree?",
"stem": "The writer disagrees. Which sentences should be cut? Select all that apply.",
"passage": "(1) A legal limit on young people's social media time would be unenforceable without intrusions that cause harms of their own. (2) To count hours, platforms would have to verify each user's age and identity, which means collecting identity documents from millions of children. (3) Such databases are attractive targets for hackers. (4) Heavy social media use has also been linked to anxiety among teenage girls. (5) Teenagers, meanwhile, would simply borrow a parent's account or switch to a platform based abroad. (6) Many parents also worry about what their children see online, such as violent or frightening videos. (7) The law would therefore burden the compliant while barely touching the determined.",
"options": [
{
"text": "Sentence 2",
"correct": false,
"why": "The mechanism of enforcement: age and identity checks. Keep."
},
{
"text": "Sentence 3",
"correct": false,
"why": "Extends S2: the checks create a new harm. 'Such databases' links back. Keep."
},
{
"text": "Sentence 4",
"correct": true,
"why": "Evidence of harm supports the other side and is not framed as a concession, so it reads as the writer arguing against the thesis. It also answers a neighbouring question: is social media harmful? Cut."
},
{
"text": "Sentence 5",
"correct": false,
"why": "The second strand: the determined simply evade the law. Keep."
},
{
"text": "Sentence 6",
"correct": true,
"why": "What children see is about content, not time, and parents' worries are not evidence about whether a legal time limit would work. Cut."
},
{
"text": "Sentence 7",
"correct": false,
"why": "The conclusion combining both strands. Keep."
}
],
"tip": "Evidence for the other side belongs in a concession with an answer, or nowhere."
},
{
"id": "s2d24-3",
"stage": 2,
"day": 24,
"skill": "thesis",
"kind": "mcq",
"prompt": "Some people believe that all scientific research should be funded by governments rather than by private companies. To what extent do you agree or disagree?",
"stem": "Which concession concedes a real point without undermining the thesis?",
"passage": "Thesis: I disagree: governments should fund basic research, but private companies are better placed to fund the development of products.",
"options": [
{
"text": "It is true that company money can bias results: in the 1960s a sugar industry group funded research that played down sugar's role in heart disease, which shows that all research would be more trustworthy in public hands.",
"correct": false,
"why": "The concession is real and well documented, but the conclusion drawn from it ('all research') adopts the opposing thesis. The example flips the position by itself."
},
{
"text": "It is true that companies fund only research they expect to profit from, but that is why basic research, with no product in sight, needs the state, while product development, where profit is the point, does not.",
"correct": true,
"why": "Correct. It turns the opposing point into the reason for the writer's own division of labour."
},
{
"text": "It is true that companies fund only research they expect to profit from, and since profit can distort science at every stage, the state should ideally fund all of it.",
"correct": false,
"why": "Concedes and then adopts the other side's conclusion."
},
{
"text": "It is true that companies fund only profitable research; on the other hand, governments also have limited budgets, so each system has its own merits.",
"correct": false,
"why": "Ends in a hedge, abandoning the clear division the thesis draws."
}
],
"tip": "A concession can be undone by its own example: check what your example concludes."
},
{
"id": "s2d24-4",
"stage": 2,
"day": 24,
"skill": "scope",
"kind": "free",
"prompt": "Many traditional festivals are now attended mainly by tourists rather than local people. Why is this happening? Is it a positive or negative development for local communities?",
"stem": "Write a full plan: thesis, two topic sentences, and for each body a two-step because-chain and one proving example. Notes are fine; the AI judges it with the plan rubric.",
"rubric": {
"ref": "plan",
"traps": [
"The 'why' has two halves: why tourists come AND why local people have stopped coming. Most plans explain only the first.",
"The verdict is for LOCAL COMMUNITIES, not for the tourism industry or the visitors' experience.",
"'Mainly by tourists' describes a shift in who attends, so the evaluation must be about that shift, not about tourism in general."
],
"band8": "Thesis: festivals are marketed abroad as attractions while local people are priced out or lose their reason to attend, and the shift is negative for communities once the festival stops being something they do and becomes something they perform. Body 1 (why): tourism boards promote festivals to fill hotels, so crowds and prices rise; locals then face higher costs and rules designed for visitors, so many stay away, and as younger residents move to cities fewer remain to take part. Example: a town's harvest procession now sells tickets for the best viewing spots, and residents who once walked in it watch from the back. Body 2 (verdict): visitor income can pay for the festival's survival, a real gain; but when locals become staff rather than participants, the meaning that made the festival worth visiting fades, so the community loses a shared ritual and, eventually, the attraction itself."
},
"tip": "'Rather than' often hides a second question: here, why have local people stopped attending?"
},
{
"id": "s2d25-1",
"stage": 2,
"day": 25,
"skill": "scope",
"kind": "mcq",
"prompt": "Some people believe that the increasing use of automation in factories will benefit workers in developing countries in the long term. To what extent do you agree or disagree?",
"stem": "Which pair of topic sentences addresses every qualifier in the prompt?",
"options": [
{
"text": "Automation makes factories more productive and lowers the price of manufactured goods for consumers around the world, including in poorer countries. / It also reduces accidents, because machines take over the most dangerous and exhausting tasks on the factory floor, such as welding and heavy lifting.",
"correct": false,
"why": "The first sentence is about consumers, even those in poorer countries, not workers. The second concerns workers but says nothing about developing countries or the long term, so the pair is only half on scope."
},
{
"text": "In the short term, many factory workers will lose their jobs to machines. / This will cause unemployment and social unrest in the areas where factories close.",
"correct": false,
"why": "Ignores 'in the long term', which is the claim's whole point: supporters already concede short-term losses."
},
{
"text": "Developed countries will benefit most from automation because they can afford the robots. / Developing countries, by contrast, will fall further behind.",
"correct": false,
"why": "About countries, not workers, and it compares the two groups of countries instead of judging the long-term effect on the workers themselves."
},
{
"text": "Developing-country workers once climbed from farms into labour-intensive factories, as in South Korea and later China, a path built on cheap labour, which automation erodes. / The few who maintain the new machines earn more, but they are too few to replace the jobs that would have been the first step up for millions.",
"correct": true,
"why": "Correct. Both sentences are about workers in developing countries over the long term, the second concedes a real gain and outweighs it, and the position is clear."
}
],
"tip": "Qualifiers like 'in the long term' are where the real debate lies. Aim your topic sentences at them."
},
{
"id": "s2d25-2",
"stage": 2,
"day": 25,
"skill": "example",
"kind": "mcq",
"prompt": "Some people think that the most effective way to reduce household energy use is to raise energy prices. To what extent do you agree or disagree?",
"stem": "The writer disagrees. Which example best proves the claim below?",
"passage": "Claim: Higher prices do least to reduce waste where the waste is built into the home, because the people paying the bills often cannot afford, or are not allowed, to fix it.",
"options": [
{
"text": "When energy prices soared across Europe in 2022 after Russia cut gas supplies, household gas consumption fell substantially in many countries as families turned down their heating and heated fewer rooms.",
"correct": false,
"why": "The strongest distractor: real, well documented and about prices and household energy, but it shows prices working, which supports the opposing view. Usable only as a concession."
},
{
"text": "Many governments, including the UK's, have offered grants to help households pay for insulation.",
"correct": false,
"why": "Shows a policy exists. It could support a solutions paragraph, not this claim about why prices fail to reduce waste."
},
{
"text": "A tenant in a draughty, single-glazed flat whose heating bill doubles cannot insulate a home she does not own; she can only turn the heating down and sit in the cold, while heat still escapes through the windows.",
"correct": true,
"why": "Correct. A specific scenario showing both halves of the claim: the price rises, yet the waste remains because the person paying cannot fix it."
},
{
"text": "In winter, energy bills rise in most homes because people use more heating when the weather is cold.",
"correct": false,
"why": "True but trivial: seasonal demand says nothing about prices or built-in waste."
}
],
"tip": "A well-documented example that proves the other side is worse than none, unless you use it as a concession."
},
{
"id": "s2d25-3",
"stage": 2,
"day": 25,
"skill": "cohesion",
"kind": "order",
"prompt": "Air travel is becoming cheaper, and more people are flying abroad for short holidays. Do the advantages of this outweigh the disadvantages?",
"stem": "Reorder the scrambled sentences into a coherent body paragraph. Use the reference words to find the links.",
"options": [
{
"text": "For travellers, cheap short-haul flights offer real gains, but these are outweighed by costs that fall on people who never board the plane.",
"correct": false,
"why": "Topic sentence: concedes the gains and gives the verdict."
},
{
"text": "A weekend in another country, once a luxury, is now within reach of students and low-paid workers.",
"correct": false,
"why": "The advantage, stated concretely."
},
{
"text": "That access is not trivial: people who have walked through a foreign city are less likely to see its residents as a caricature.",
"correct": false,
"why": "'That access' refers to the affordable weekend just described."
},
{
"text": "Yet the emissions from those flights are paid for elsewhere, in heatwaves and floods affecting countries whose citizens rarely fly at all.",
"correct": false,
"why": "'Yet' pivots to the disadvantage; 'those flights' needs the flights already mentioned."
},
{
"text": "A return flight from London to Barcelona emits more carbon dioxide per passenger than an average person in several of the world's poorest countries produces in a year.",
"correct": false,
"why": "Makes the unequal cost concrete; it must follow the claim it illustrates."
},
{
"text": "A benefit enjoyed over a weekend cannot justify a cost imposed for decades on people with no say in it.",
"correct": false,
"why": "Weighs the two sides and closes on the verdict."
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
"tip": "A concession inside a paragraph needs a pivot ('Yet') and a referent ('those flights') to hold the order."
},
{
"id": "s2d25-4",
"stage": 2,
"day": 25,
"skill": "scope",
"kind": "free",
"prompt": "Some people think that governments should provide free university education only for students studying subjects that the country needs, such as medicine and engineering. To what extent do you agree or disagree?",
"stem": "Write a full plan: thesis, two topic sentences, and for each body a two-step because-chain and one proving example. Notes are fine; the AI judges it with the plan rubric.",
"rubric": {
"ref": "plan",
"traps": [
"The debatable word is 'only': whether free tuition is good in general is a neighbouring question. The plan must argue about restricting it to certain subjects.",
"'Subjects that the country needs' assumes someone can identify them in advance; a strong plan asks who decides and whether needs change over a career.",
"Arguing that medicine and engineering are important, which nobody disputes."
],
"band8": "Thesis: I disagree, because a government's forecast of which subjects are needed is less reliable than students' own choices, though targeted support for clear, long-lasting shortages is sensible. Body 1 (concession): where a shortage is obvious, such as doctors in rural areas, free tuition tied to years of service fills posts that would otherwise stay empty; example: a scheme that waives medical fees for graduates who work five years in remote towns. Body 2 (position): needs change faster than degrees are completed, so a list drawn up today may be wrong by the time students graduate, and restricting free places steers able students away from fields that turn out to matter; example: a list drawn up in 2005 would have left out data science, which barely existed as a degree subject then and is now in high demand."
},
"tip": "Find the one word that turns a familiar topic into a different question. Here it is 'only'."
},
{
"id": "s3-01",
"stage": 3,
"day": 26,
"skill": "scope",
"kind": "free",
"prompt": "Some people believe that smoking should be banned in all public places, including outdoor areas such as parks and beaches. To what extent do you agree or disagree?",
"stem": "Timed essay: 40 minutes, 250 to 300 words. Plan for 5 minutes, proofread for 3.",
"rubric": {
"ref": "essay",
"minutes": 40,
"minWords": 250,
"maxWords": 300,
"traps": [
"Indoor bans are widely accepted; the debatable part is OUTDOOR areas, where second-hand smoke disperses quickly. Arguments about smoking in restaurants answer an easier question.",
"The harm smoking does to smokers themselves is not a reason for a public-place ban unless it is tied to harm to others, litter or the example set to children.",
"'All' public places: a position that accepts some outdoor bans (playgrounds) but not others must say exactly where the line falls."
]
},
"tip": "Write your thesis about the word 'outdoor' first; everything else follows."
},
{
"id": "s3-02",
"stage": 3,
"day": 28,
"skill": "thesis",
"kind": "free",
"prompt": "Some people think that children should start formal schooling at the age of four. Others believe it is better for them to start at seven. Discuss both views and give your own opinion.",
"stem": "Timed essay: 40 minutes, 250 to 300 words. Plan for 5 minutes, proofread for 3.",
"rubric": {
"ref": "essay",
"minutes": 40,
"minWords": 250,
"maxWords": 300,
"traps": [
"'Formal schooling' means structured lessons in reading and maths, not childcare or play-based nursery; defending nursery attendance does not answer the question.",
"Your opinion must choose an age or a clear condition (for example, school at four but play-based until seven), not 'it depends on the child'.",
"Each view needs its strongest reason: early support for disadvantaged children for four; learning through play and later catch-up for seven."
]
},
"tip": "If you take a middle position, state the exact line you are drawing in one sentence."
},
{
"id": "s3-03",
"stage": 3,
"day": 30,
"skill": "scope",
"kind": "free",
"prompt": "More and more companies are allowing employees to choose their own working hours. Do the advantages of this outweigh the disadvantages?",
"stem": "Timed essay: 40 minutes, 250 to 300 words. Plan for 5 minutes, proofread for 3.",
"rubric": {
"ref": "essay",
"minutes": 40,
"minWords": 250,
"maxWords": 300,
"traps": [
"Choosing working HOURS is not the same as working from home; arguments about commuting or home offices drift to a different policy.",
"'Outweigh' requires a verdict: present both sides, then say which is heavier and why.",
"Advantages and disadvantages can fall on employees, employers or teams; say whose interests you are weighing rather than mixing them."
]
},
"tip": "In an 'outweigh' essay, the verdict belongs in the introduction, not only the conclusion."
},
{
"id": "s3-04",
"stage": 3,
"day": 32,
"skill": "thesis",
"kind": "free",
"prompt": "In many cities, old industrial areas such as docks and factories are being turned into expensive apartments and shops. Is this a positive or negative development?",
"stem": "Timed essay: 40 minutes, 250 to 300 words. Plan for 5 minutes, proofread for 3.",
"rubric": {
"ref": "essay",
"minutes": 40,
"minWords": 250,
"maxWords": 300,
"traps": [
"'Expensive' is the key qualifier: regeneration itself is rarely disputed; the question is who the new area is for.",
"Describing the transformation without a verdict, or saying 'both' without deciding which effect dominates.",
"Examples must show cause and effect (for example, rising rents pushing out existing residents), not just name a famous waterfront."
]
},
"tip": "Decide your verdict and the one reason that decides it before you write a word."
},
{
"id": "s3-05",
"stage": 3,
"day": 34,
"skill": "development",
"kind": "free",
"prompt": "In many countries, the amount of food that is thrown away is increasing. What are the causes of this, and what can be done to solve the problem?",
"stem": "Timed essay: 40 minutes, 250 to 300 words. Plan for 5 minutes, proofread for 3.",
"rubric": {
"ref": "essay",
"minutes": 40,
"minWords": 250,
"maxWords": 300,
"traps": [
"The causes must explain the INCREASE: 'people buy too much' needs a reason why that happens more now, such as multi-buy discounts or confusing date labels.",
"Each solution must target a cause you named; a generic 'raise awareness' matches nothing.",
"Food is wasted on farms, in shops and at home: say which stage you are discussing so each solution has a clear target."
]
},
"tip": "Plan causes and solutions as pairs, with an arrow from each cause to its fix."
},
{
"id": "s3-06",
"stage": 3,
"day": 36,
"skill": "relevance",
"kind": "free",
"prompt": "In some countries, grandparents now play a much larger role in raising their grandchildren. Why is this happening? What effects does this have on the children?",
"stem": "Timed essay: 40 minutes, 250 to 300 words. Plan for 5 minutes, proofread for 3.",
"rubric": {
"ref": "essay",
"minutes": 40,
"minWords": 250,
"maxWords": 300,
"traps": [
"The effects must be on the CHILDREN, not on the grandparents' health or the parents' careers, which are the obvious but off-scope ideas.",
"The first answer must explain why grandparents' role is growing (both parents working, childcare costs, longer healthy lives), not why grandparents make good carers.",
"No verdict is required, but each effect needs a causal chain and a specific example."
]
},
"tip": "Before writing your effects paragraph, cross out every idea that is about adults."
},
{
"id": "s3-07",
"stage": 3,
"day": 38,
"skill": "thesis",
"kind": "free",
"prompt": "Some people believe that news websites should be legally required to tell readers when a story has been written with the help of artificial intelligence. To what extent do you agree or disagree?",
"stem": "Timed essay: 40 minutes, 250 to 300 words. Plan for 5 minutes, proofread for 3.",
"rubric": {
"ref": "essay",
"minutes": 40,
"minWords": 250,
"maxWords": 300,
"traps": [
"'Legally required' is the debatable part: that labelling is good practice is easier to argue than that the law should force it.",
"'With the help of' is broad: a strong answer says where the line falls, from spell-checking to fully generated articles.",
"Drifting into whether AI journalism is accurate or will replace journalists, which are neighbouring questions."
]
},
"tip": "Define what your position covers: 'with the help of' could mean almost anything."
},
{
"id": "s3-08",
"stage": 3,
"day": 40,
"skill": "development",
"kind": "free",
"prompt": "Some people think that professional sports stars are paid far too much. Others believe their high salaries are justified. Discuss both views and give your own opinion.",
"stem": "Timed essay: 40 minutes, 250 to 300 words. Plan for 5 minutes, proofread for 3.",
"rubric": {
"ref": "essay",
"minutes": 40,
"minWords": 250,
"maxWords": 300,
"traps": [
"'Justified' needs a principle (market value, short careers, revenue generated, social contribution); saying athletes train hard does not justify the amount.",
"Comparing athletes with nurses is the obvious move; it needs a chain explaining why pay should or should not reflect social value, or it stays an assertion.",
"'Far too much' is a strong claim: your opinion must address the degree, not only the direction."
]
},
"tip": "Name the principle that decides what 'too much' means, then argue from it."
},
{
"id": "s3-09",
"stage": 3,
"day": 42,
"skill": "example",
"kind": "free",
"prompt": "More people are choosing to travel by train rather than by plane for journeys within their own continent, even when the train takes much longer. Do the advantages of this outweigh the disadvantages?",
"stem": "Timed essay: 40 minutes, 250 to 300 words. Plan for 5 minutes, proofread for 3.",
"rubric": {
"ref": "essay",
"minutes": 40,
"minWords": 250,
"maxWords": 300,
"traps": [
"'Even when the train takes much longer' means the time cost must be weighed directly, not ignored.",
"Environmental benefits need a specific comparison or scenario, not a vague claim that trains are greener.",
"The effects fall on travellers, the environment and transport systems; say which you are weighing and keep the weighing consistent."
]
},
"tip": "Use one concrete journey between two named cities as the example both sides are measured against."
},
{
"id": "s3-10",
"stage": 3,
"day": 44,
"skill": "scope",
"kind": "free",
"prompt": "Many people now rely on apps and smart devices to track their sleep, diet and exercise. Is this a positive or negative development?",
"stem": "Timed essay: 40 minutes, 250 to 300 words. Plan for 5 minutes, proofread for 3.",
"rubric": {
"ref": "essay",
"minutes": 40,
"minWords": 250,
"maxWords": 300,
"traps": [
"'Rely on' is the key verb: the question is about dependence on devices, not about whether exercise or sleep is good.",
"The health benefits of being active are off-scope unless the device is what causes them.",
"A verdict is required; 'useful if used sensibly' is a hedge unless you define sensible use and say which outcome is more common."
]
},
"tip": "Every body sentence should mention the device or the reliance, not just the health habit."
},
{
"id": "s3-11",
"stage": 3,
"day": 46,
"skill": "relevance",
"kind": "free",
"prompt": "Crimes such as online fraud and identity theft are increasingly aimed at ordinary people rather than at businesses. Why is this happening? What can be done to protect individuals?",
"stem": "Timed essay: 40 minutes, 250 to 300 words. Plan for 5 minutes, proofread for 3.",
"rubric": {
"ref": "essay",
"minutes": 40,
"minWords": 250,
"maxWords": 300,
"traps": [
"The causes must explain why criminals now target INDIVIDUALS rather than businesses (weaker personal security, more personal data online, cheap automated scams), not why cybercrime exists.",
"Solutions must protect individuals; measures that protect only banks or companies are off-scope unless they pass protection on to customers.",
"'People should be careful' is not a solution until it says who acts and how that stops the crime."
]
},
"tip": "'Rather than at businesses' tells you exactly what your causes paragraph must explain."
},
{
"id": "s3-12",
"stage": 3,
"day": 48,
"skill": "thesis",
"kind": "free",
"prompt": "Many young people today know very little about the traditional music and art of their own country. Why is this? Should schools try to change it?",
"stem": "Timed essay: 40 minutes, 250 to 300 words. Plan for 5 minutes, proofread for 3.",
"rubric": {
"ref": "essay",
"minutes": 40,
"minWords": 250,
"maxWords": 300,
"traps": [
"The second question asks 'should', so it needs a yes, a no or a clearly limited yes, not a list of activities schools could run.",
"The causes must explain young people's lack of knowledge, not why traditional art is valuable.",
"If you say yes, address the cost: what would schools teach less of?"
]
},
"tip": "A 'should' question is an opinion question in disguise. Answer it in your introduction."
},
{
"id": "s3-13",
"stage": 3,
"day": 50,
"skill": "development",
"kind": "free",
"prompt": "Some people think that governments should spend more money on preventing natural disasters, for example by building flood defences, than on helping people after disasters happen. To what extent do you agree or disagree?",
"stem": "Timed essay: 40 minutes, 250 to 300 words. Plan for 5 minutes, proofread for 3.",
"rubric": {
"ref": "essay",
"minutes": 40,
"minWords": 250,
"maxWords": 300,
"traps": [
"'More than' is a comparison: showing that prevention is good is not enough; you must say why it deserves more money than relief, or why not.",
"Earthquakes and storms cannot be prevented, only prepared for; a precise answer separates preventing the hazard from reducing the damage.",
"Relief can never be abandoned, so a position favouring prevention must still say what happens when defences fail."
]
},
"tip": "Check that each body compares the two kinds of spending rather than praising one."
},
{
"id": "s3-14",
"stage": 3,
"day": 52,
"skill": "scope",
"kind": "free",
"prompt": "Some people believe that testing medicines on animals should be banned. Others think it is necessary to protect human health. Discuss both views and give your own opinion.",
"stem": "Timed essay: 40 minutes, 250 to 300 words. Plan for 5 minutes, proofread for 3.",
"rubric": {
"ref": "essay",
"minutes": 40,
"minWords": 250,
"maxWords": 300,
"traps": [
"The prompt is about MEDICINES, not cosmetics; arguments against cosmetic testing answer an easier question.",
"'Banned' is absolute: a position that allows testing only where no alternative exists must say so explicitly.",
"If you argue that alternatives (cell cultures, computer models) can replace animals, explain what they can and cannot yet do rather than asserting that they work."
]
},
"tip": "State the strongest version of the view you reject before you reject it."
},
{
"id": "s3-15",
"stage": 3,
"day": 54,
"skill": "scope",
"kind": "free",
"prompt": "Some companies now use artificial intelligence to screen job applications before any human reads them. Do the advantages of this outweigh the disadvantages for job applicants?",
"stem": "Timed essay: 40 minutes, 250 to 300 words. Plan for 5 minutes, proofread for 3.",
"rubric": {
"ref": "essay",
"minutes": 40,
"minWords": 250,
"maxWords": 300,
"traps": [
"'For job applicants' rules out the obvious advantage, saving the company time, unless it is translated into a benefit for applicants such as faster replies.",
"The disadvantages need a mechanism (for example, software trained on past hires favours candidates who resemble them), not a general fear of AI.",
"You must weigh and decide; 'it depends on the software' is a hedge."
]
},
"tip": "Cross out every advantage that belongs to the employer before you plan."
},
{
"id": "s3-16",
"stage": 3,
"day": 56,
"skill": "development",
"kind": "free",
"prompt": "In some countries, patients can now read their medical test results on a phone app before they have spoken to a doctor. Is this a positive or negative development?",
"stem": "Timed essay: 40 minutes, 250 to 300 words. Plan for 5 minutes, proofread for 3.",
"rubric": {
"ref": "essay",
"minutes": 40,
"minWords": 250,
"maxWords": 300,
"traps": [
"The key detail is 'before they have spoken to a doctor': the question is about receiving results without explanation, not about digital records in general.",
"Each argument must reach an outcome: anxiety from misreading a result, or earlier action from seeing it sooner.",
"A verdict is needed; if it depends on the kind of result, say which kinds and why."
]
},
"tip": "Put the prompt's most specific phrase into your thesis."
},
{
"id": "s3-17",
"stage": 3,
"day": 58,
"skill": "relevance",
"kind": "free",
"prompt": "Many cities are becoming much hotter in summer than the countryside around them. What are the causes of this, and what can city governments do to reduce the problem?",
"stem": "Timed essay: 40 minutes, 250 to 300 words. Plan for 5 minutes, proofread for 3.",
"rubric": {
"ref": "essay",
"minutes": 40,
"minWords": 250,
"maxWords": 300,
"traps": [
"Global warming is the obvious idea but cannot be the main cause: it heats the countryside too. The causes must explain why the CITY is hotter than its surroundings (dark surfaces, few trees, waste heat from buildings and traffic).",
"Solutions must be within a city government's power (planting, building rules, reflective roofs), not international climate agreements.",
"Each solution must match a cause you have explained."
]
},
"tip": "When the obvious answer applies everywhere, it cannot explain a difference between places."
},
{
"id": "s3-18",
"stage": 3,
"day": 60,
"skill": "scope",
"kind": "free",
"prompt": "Some people think that newspapers and television should not be allowed to publish the names of people accused of crimes until they have been found guilty. Why might this be a good idea? What problems might it cause?",
"stem": "Timed essay: 40 minutes, 250 to 300 words. Plan for 5 minutes, proofread for 3.",
"rubric": {
"ref": "essay",
"minutes": 40,
"minWords": 250,
"maxWords": 300,
"traps": [
"Neither question asks for your opinion: both must be answered fully, and a long personal verdict spends words on a question not asked.",
"The subject is ACCUSED people, not convicted criminals; arguments about naming offenders miss the point.",
"The problems must come from the restriction itself (for example, other victims not coming forward, rumours spreading unchecked online), not from crime reporting in general."
]
},
"tip": "When a prompt asks no opinion question, spend your words on the two it does ask."
},
{
"id": "s3-19",
"stage": 3,
"day": 62,
"skill": "thesis",
"kind": "free",
"prompt": "Some people believe that the main purpose of education should be to prepare students for employment, and that subjects with no obvious practical use, such as philosophy and ancient history, should be removed from school timetables. To what extent do you agree or disagree?",
"stem": "Timed essay: 40 minutes, 250 to 300 words. Plan for 5 minutes, proofread for 3.",
"rubric": {
"ref": "essay",
"minutes": 40,
"minWords": 250,
"maxWords": 300,
"traps": [
"There are two claims: that the main purpose is employment, AND that such subjects should be removed. You may agree with one and not the other, but you must address both.",
"'School timetables', not universities: arguments about degree choices are off-scope.",
"Calling philosophy 'interesting' does not answer the employment claim; show what it contributes, or concede that it adds little to job prospects and argue why that does not matter."
]
},
"tip": "Split the prompt into its two claims and give each a verdict in your thesis."
},
{
"id": "s3-20",
"stage": 3,
"day": 64,
"skill": "development",
"kind": "free",
"prompt": "Some people argue that, because cities produce most of a country's wealth, governments should spend most of their transport budget on cities rather than rural areas. Others believe this is unfair to people who live in the countryside. Discuss both views and give your own opinion.",
"stem": "Timed essay: 40 minutes, 250 to 300 words. Plan for 5 minutes, proofread for 3.",
"rubric": {
"ref": "essay",
"minutes": 40,
"minWords": 250,
"maxWords": 300,
"traps": [
"The first view rests on a premise ('because cities produce most of the wealth'); a strong answer tests that reasoning, not just the conclusion.",
"'Most of' is a matter of degree: your opinion must say whether cities should get most of the money, not whether they should get any.",
"The fairness view needs a mechanism (rural residents without cars cannot reach jobs, clinics or schools), not just an appeal to equality."
]
},
"tip": "When a view comes with a 'because', test the because."
}
]
};
