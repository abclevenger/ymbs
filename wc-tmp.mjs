import { blogPosts } from './src/lib/blogPosts.ts';
import { countArticleWords } from './src/lib/blog/readTime.ts';
const rows = blogPosts.map(p => ({ slug: p.slug, words: countArticleWords(p.content), cat: p.category }));
rows.sort((a,b)=>a.words-b.words);
for (const r of rows) console.log(String(r.words).padStart(5), r.slug);
console.log('---');
const sum = rows.reduce((s,r)=>s+r.words,0);
console.log('total', rows.length, 'sum', sum, 'avg', Math.round(sum/rows.length));
console.log('under500', rows.filter(r=>r.words<500).length, 'under800', rows.filter(r=>r.words<800).length, 'under900', rows.filter(r=>r.words<900).length);
