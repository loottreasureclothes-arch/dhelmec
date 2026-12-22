// Lista de piezas del cotizador. Arma el texto y app.js lo manda por WhatsApp (o por correo si no hay WhatsApp).
(function(){
  var $=function(i){return document.getElementById(i)}, L=[], f=$("f-ductos"); if(!f) return;
  function pinta(){ var u=$("d-lista"); u.innerHTML=""; L.forEach(function(t,i){ var li=document.createElement("li"),s=document.createElement("span"),b=document.createElement("button"); s.textContent=t; b.type="button"; b.textContent="Quitar"; b.setAttribute("aria-label","Quitar "+t); b.onclick=function(){L.splice(i,1);pinta()}; li.appendChild(s); li.appendChild(b); u.appendChild(li); }); }
  function agrega(){ var c=$("d-can").value.trim(), m=$("d-med").value.trim();
    if(!(parseFloat(c)>0)){ $("d-av").textContent="Pon la cantidad para agregar la pieza."; $("d-can").focus(); return false; }
    if($("d-uni").value==="piezas"&&!Number.isInteger(Number(c))){ $("d-av").textContent="Las piezas van en número entero."; $("d-can").focus(); return false; }
    L.push(c+" "+(Number(c)===1?$("d-uni").value.replace(/s$/,""):$("d-uni").value)+" de "+$("d-tipo").value+", "+$("d-mat").value+", medida: "+(m||"No sé")+", calibre: "+($("d-cal").value.trim()||"No sé"));
    $("d-can").value=""; $("d-med").value=""; $("d-av").textContent="Agregada a tu lista."; pinta(); return true; }
  $("d-tipo").addEventListener("change",function(){ $("d-uni").value=/ducto/i.test(this.value)?"metros":"piezas"; });
  $("d-add").addEventListener("click",agrega);
  ["d-med","d-cal","d-can"].forEach(function(i){ $(i).addEventListener("keydown",function(e){ if(e.key==="Enter"){ e.preventDefault(); agrega(); } }); });
  f.addEventListener("submit",function(e){
    if($("d-can").value.trim()&&!agrega()){ e.preventDefault(); e.stopImmediatePropagation(); return; }
    if($("d-med").value.trim()){ e.preventDefault(); e.stopImmediatePropagation(); $("d-av").textContent="Te falta la cantidad de la última pieza."; $("d-can").focus(); return; }
    if(!L.length){ e.preventDefault(); e.stopImmediatePropagation(); $("d-av").textContent="Agrega al menos una pieza a tu lista."; $("d-can").focus(); return; }
    $("mensaje").value="Cotización de ductos (desde la página web)\n- "+L.join("\n- ")+"\nEntrega: "+($("d-ciu").value||"por definir")+"\nServicio: "+$("d-ins").value+($("d-not").value?"\nNotas: "+$("d-not").value:"");
  });
})();
