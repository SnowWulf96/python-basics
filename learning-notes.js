import {concepts} from './concepts.js';
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rules=concepts.map(concept=>({concept,pattern:new RegExp(concept.pattern,'i')}));
const textOf=lesson=>[lesson.title,lesson.intro,...lesson.paragraphs,lesson.gotcha,...lesson.takeaways,lesson.exercise.prompt].join(' ').replace(/<[^>]*>/g,' ');
export function termsFor(lesson){
 const text=textOf(lesson);const heading=lesson.title+' '+lesson.intro;
 return rules.filter(({concept,pattern})=>concept.lessons?concept.lessons.includes(lesson.id):pattern.test(text))
  .map(({concept,pattern},index)=>({concept,score:concept.lessons?100:pattern.test(heading)?10:1,index}))
  .sort((a,b)=>b.score-a.score||a.index-b.index).map(item=>item.concept);
}
function card(concept,lesson){
 return `<article class="concept-card"><h3>${escape(concept.title)}</h3><p>${escape(concept.explanation)}</p><p class="concept-example"><strong>For example:</strong> ${escape(concept.example)}</p>${concept.code?`<div class="concept-code"><p class="eyebrow">Python</p><pre><code>${escape(concept.code)}</code></pre><p class="eyebrow">What it prints</p><pre class="concept-output">${escape(concept.output)}</pre></div>`:''}${lesson?`<a class="text-button" href="#/lesson/${lesson.id}">Open a related lesson</a>`:''}</article>`;
}
export function renderLessonTerms(lesson){
 const terms=termsFor(lesson);if(!terms.length)return '';
 const sources=[...new Map(terms.map(term=>[term.reading,term])).values()];
 return `<section class="concept-notes" aria-label="Concepts explained"><h2>Understand the terms.</h2><p class="small-note">Read these first if the words or symbols are new. You can also search all definitions in the cheat sheet.</p><div class="concept-list">${terms.map(term=>card(term)).join('')}</div><details class="concept-reading"><summary>Further reading: official documentation</summary><p>These links go into more detail. The lesson explains what you need before the exercise.</p><ul>${sources.map(term=>`<li><a href="${escape(term.reading)}" target="_blank" rel="noreferrer">${escape(term.title)}</a></li>`).join('')}</ul></details></section>`;
}
export function renderGlossary(query='',lessons=[]){
 const lower=query.trim().toLowerCase();
 const matches=concepts.filter(term=>[term.title,term.explanation,term.example,term.code||''].join(' ').toLowerCase().includes(lower));
 return `<section class="concept-glossary" aria-label="Concept glossary"><h2>Concepts, explained.</h2><p class="small-note">${matches.length} definitions match. Each includes an example and a primary documentation link.</p><div class="concept-list">${matches.map(term=>{const related=lessons.find(l=>new RegExp(term.pattern,'i').test(l.title))||lessons.find(l=>termsFor(l).includes(term));return card(term,related)+`<p class="concept-source"><a href="${escape(term.reading)}" target="_blank" rel="noreferrer">Further reading: ${escape(term.title)}</a></p>`;}).join('')||'<p>No matching concepts. Try a shorter word.</p>'}</div></section>`;
}
