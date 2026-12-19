const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync('index.html','utf8')
eval(html.split('<script id=engine>')[1].split('</script>')[0]+'\nrun({win,ai,deck,shuffle,without,runs,triples})')
function run({win,ai,deck,shuffle,without,runs,triples}){
 assert.equal(runs.length,44);assert.equal(triples.length,100)
 const rest=[15,16,17,7,20,33]
 for(const run of [[0,1,2,3],[10,11,12,0]])assert(win([...run,...rest]))
 assert(!win([11,12,0,1,...rest]))
 assert(!win([0,1,2,3,4,5,7,20,33,45]))
 const a=ai({hand:[0,1,2,42,...rest],pile:[3],known:[30],events:[]})
 assert(a.take);assert.equal(a.open.drop,42)
 assert(Math.abs(a.p[30]-1)<1e-8)
 assert(Math.abs(a.p.reduce((x,y)=>x+y)-10)<1e-8)
 for(let g=0;g<Number(process.argv[2]||1);g++){
 let stock=shuffle(deck.slice()),hands=[stock.splice(0,10),stock.splice(0,10)],pile=[stock.pop()],known=[[],[]],log=[]
 for(let i=0;i<160;i++){
 let j=i%2,h=hands[j],offer=pile.at(-1)
 let a=ai({hand:h,known:known[1-j],pile,events:log.map(e=>({...e,human:e.j!==j}))})
 let c=a.take?pile.pop():stock.pop(),drop=(a.take?a.open:a.choices[c]).drop
 if(a.take)known[j].push(c)
 known[j]=without(known[j],drop);hands[j]=without([...h,c],drop);pile.push(drop)
 log.push({j,offer,open:a.take,drop})
 assert.equal(hands[j].length,10)
 assert.equal(new Set([...hands.flat(),...stock,...pile]).size,52)
 if(win(hands[j]))break
 if(!stock.length){let t=pile.pop();stock=shuffle(pile);pile=[t]}
 }
 console.log('Game',g+1,log.length,'turns',hands.some(win)?'won':'capped')
 }
}
