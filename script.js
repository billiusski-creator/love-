const yes=document.getElementById("yes");
const no=document.getElementById("no");

function move(){

const x=Math.random()*(window.innerWidth-150);

const y=Math.random()*(window.innerHeight-80);

no.style.left=x+"px";
no.style.top=y+"px";

}

no.addEventListener("touchstart",move);
no.addEventListener("mouseover",move);

yes.onclick=function(){

document.body.innerHTML=`

<div style="display:flex;justify-content:center;align-items:center;flex-direction:column;height:100vh;background:#ffe6ef;text-align:center;padding:20px;">

<img src="second.jpg" style="width:260px;border-radius:20px;">

<h1 style="color:#ff3b7d;">Ураааа! 🤍</h1>

<h2>Я тебя тоже очень люблю 😊💋</h2>

<h3>Спасибо, что ты есть у меня ❤️</h3>

</div>

`;

}
0
0

