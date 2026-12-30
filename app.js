const grid=document.getElementById("games-grid");
const empty=document.getElementById("empty-state");
const count=document.getElementById("game-count");
document.getElementById("year").textContent=new Date().getFullYear();
const games=Array.isArray(GAMES)?GAMES:[];
count.textContent=`${games.length} ${games.length===1?"JOGO":"JOGOS"}`;
empty.hidden=games.length>0;
games.forEach(game=>{
  const card=document.createElement("article");
  card.className="game-card";
  const cover=document.createElement("div");cover.className="game-cover";cover.textContent=(game.title||"CE").slice(0,2).toUpperCase();
  const info=document.createElement("div");info.className="game-info";
  const title=document.createElement("h3");title.textContent=game.title||"Jogo sem nome";
  const desc=document.createElement("p");desc.textContent=game.description||"Confira este lançamento da Cleitin Entertaiments.";
  const meta=document.createElement("div");meta.className="game-meta";
  const details=document.createElement("span");details.textContent=`${game.genre||"Android"} · v${game.version||"1.0"}`;
  const button=document.createElement("button");button.className="download-btn";button.textContent="BAIXAR APK";
  if(game.downloadUrl){button.addEventListener("click",()=>window.open(game.downloadUrl,"_blank","noopener,noreferrer"));}
  else{button.disabled=true;button.textContent="INDISPONÍVEL";}
  meta.append(details,button);info.append(title,desc,meta);card.append(cover,info);grid.append(card);
});