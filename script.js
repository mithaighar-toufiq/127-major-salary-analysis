
"use strict";
var $=function(id){return document.getElementById(id)};
// sample dataset: start/mid in ₹ lakh per annum
var DATA=[
["Computer Science","Engineering",7.2,18.5],["Electrical Engineering","Engineering",6.4,15.8],
["Mechanical Engineering","Engineering",5.6,13.2],["Civil Engineering","Engineering",4.8,11.4],
["Data Science","Engineering",7.8,19.6],["Finance","Business",5.9,16.9],
["Marketing","Business",4.6,11.8],["Human Resources","Business",4.1,9.7],
["Nursing","Healthcare",5.2,10.6],["Pharmacy","Healthcare",6.1,12.9],
["Psychology","Social Sciences",3.8,8.9],["Economics","Social Sciences",5.4,14.7],
["English Literature","Humanities",3.4,7.6],["History","Humanities",3.5,8.1],
["Fine Arts","Humanities",3.1,6.8],["Biology","Sciences",4.3,10.2],
["Chemistry","Sciences",4.7,11.1],["Mathematics","Sciences",5.8,15.3],
["Education","Education",3.6,7.4],["Architecture","Design",4.9,12.2]
].map(function(r){return{name:r[0],cat:r[1],start:r[2],mid:r[3],growth:Math.round((r[3]-r[2])/r[2]*100)};});
var cats=[];DATA.forEach(function(d){if(cats.indexOf(d.cat)<0)cats.push(d.cat);});
$("cat").innerHTML='<option value="">All categories</option>'+cats.map(function(c){return "<option>"+c+"</option>"}).join("");
$("rMajor").innerHTML=DATA.map(function(d,i){return '<option value="'+i+'">'+d.name+"</option>"}).join("");
function median(a){if(!a.length)return 0;var s=a.slice().sort(function(x,y){return x-y});
 var m=Math.floor(s.length/2);return s.length%2?s[m]:(s[m-1]+s[m])/2;}
function render(){
 var q=$("q").value.trim().toLowerCase(),cat=$("cat").value,sort=$("sort").value;
 var minMid=parseFloat($("minMid").value);
 $("err").textContent=($("minMid").value&&!(minMid>=0))?"Min mid-career must be 0 or more.":"";
 var list=DATA.filter(function(d){return(!q||d.name.toLowerCase().indexOf(q)>-1)&&
  (!cat||d.cat===cat)&&(!minMid||d.mid>=minMid);});
 list.sort(function(a,b){return sort==="start"?b.start-a.start:sort==="growth"?b.growth-a.growth:
  sort==="name"?a.name.localeCompare(b.name):b.mid-a.mid;});
 var avg=function(k){return list.length?(list.reduce(function(s,d){return s+d[k]},0)/list.length):0;};
 $("stats").innerHTML=[["Majors shown",list.length],["Avg starting","₹"+avg("start").toFixed(1)+" LPA"],
  ["Avg mid-career","₹"+avg("mid").toFixed(1)+" LPA"],
  ["Median mid-career","₹"+median(list.map(function(d){return d.mid})).toFixed(1)+" LPA"],
  ["Top major",list.length?list.slice().sort(function(a,b){return b.mid-a.mid})[0].name:"—"]]
  .map(function(s){return '<div class="stat"><b>'+s[1]+"</b>"+s[0]+"</div>"}).join("");
 var max=Math.max.apply(null,DATA.map(function(d){return d.mid}));
 $("chart").innerHTML=list.length?list.map(function(d){
  return '<div class="bar-row"><span>'+d.name+'</span><span class="bar"><i style="width:'+Math.round(d.mid/max*100)+'%"></i></span><span>₹'+d.mid.toFixed(1)+" LPA</span></div>";}).join("")
  :"<p>No majors match those filters.</p>";
 $("tableWrap").innerHTML=list.length?"<table><tr><th>Major</th><th>Category</th><th>Starting</th><th>Mid-career</th><th>Growth</th></tr>"+
  list.map(function(d){return "<tr><td>"+d.name+"</td><td>"+d.cat+"</td><td>₹"+d.start.toFixed(1)+" LPA</td><td>₹"+d.mid.toFixed(1)+" LPA</td><td>+"+d.growth+"%</td></tr>"}).join("")+"</table>"
  :"<p>Nothing to tabulate — widen the filters.</p>";
}
["q","cat","minMid","sort"].forEach(function(id){$(id).addEventListener("input",render);$(id).addEventListener("change",render);});
render();
$("roi").addEventListener("submit",function(e){e.preventDefault();
 var d=DATA[+$("rMajor").value],cost=parseFloat($("rCost").value),
 base=parseFloat($("rBase").value),years=parseInt($("rYears").value,10);
 $("rErr").textContent="";$("rOut").textContent="";
 if(!(cost>=0)||!(base>=0)||!(years>=1&&years<=40)){$("rErr").textContent="Enter cost ≥ 0, baseline ≥ 0, and years between 1 and 40.";return;}
 // simple model: salary grows linearly start->mid over 12 years
 var total=0,payback=null;
 for(var y=1;y<=years;y++){
  var sal=(d.start+(d.mid-d.start)*Math.min(y,12)/12)*100000;
  total+=sal-base;
  if(payback===null&&total>=cost)payback=y;
 }
 var net=total-cost;
 var fmt=function(n){return "₹"+Math.round(n).toLocaleString("en-IN");};
 $("rOut").textContent=d.name+": over "+years+" years the modelled uplift vs baseline is "+fmt(total)+
  "; after "+fmt(cost)+" degree cost, net = "+fmt(net)+
  (payback?"; cost recovered in year "+payback+".":"; cost not recovered within "+years+" years.")+
  " (Sample-data estimate.)";
 try{localStorage.setItem("p127-roi",JSON.stringify({major:d.name,cost:cost,base:base,years:years,net:Math.round(net)}))}catch(e){}
});
