// Générateurs de questions procédurales (une catégorie peut en déclarer via {"type":"generateur","generateur":"nom"}).
// Pour ajouter un générateur : l'ajouter à GENERATORS ; il doit renvoyer { enonce, options[5], answer, explication }.
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const sh = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const mk = (q, c, w) => { const o = sh([c, ...w]); return { q, o, a: o.indexOf(c) }; };
const near=c=>{const s=new Set([c]);while(s.size<5)s.add(c+R(1,Math.max(4,Math.round(Math.abs(c)*.4)))*(R(0,1)?1:-1));return[...s].slice(1).map(String)};
const sets=(c,g)=>{const s=new Set([c]);for(let n=0;n<99&&s.size<5;n++)s.add(g());return[...s].slice(1)};
const sg=(n,v)=>(n<0?"− ":"+ ")+Math.abs(n)+v,co=a=>a>1?a:"",S=(u,v)=>"x = "+Math.min(u,v)+" ou x = "+Math.max(u,v),V=["0","1/2","√2/2","√3/2","1","−1","−1/2","√3"],rs=()=>R(1,9)*(R(0,1)?1:-1);
const T=[["sin(π/6)","1/2"],["cos(π/3)","1/2"],["sin(π/4)","√2/2"],["cos(π/6)","√3/2"],["sin(π/2)","1"],["cos(π)","−1"],["tan(π/4)","1"],["sin(π)","0"],["cos(π/2)","0"],["sin(π/3)","√3/2"],["cos(2π/3)","−1/2"],["tan(π/3)","√3"]];
function mathQ(){const t=R(0,17);let q,c,w,a,b,e,x,y,k,r,s,n;
if(t<2){a=[1,1,2,3][R(0,3)];r=rs();s=rs();while(r==s||r+s==0)s=rs();q="Résoudre "+co(a)+"x² "+sg(-a*(r+s),"x")+" "+sg(a*r*s,"")+" = 0";c=S(r,s);w=sets(c,()=>R(0,1)?S(-r,-s):S(R(-9,9),R(-9,9)))}
else if(t==2){a=R(1,4);b=R(-6,6);e=R(-5,5);q="Discriminant de "+co(a)+"x² "+sg(b,"x")+" "+sg(e,"");c=b*b-4*a*e}
else if(t==3){a=R(1,3);s=R(-9,9)||5;if(R(0,1)){q="Somme des racines de "+co(a)+"x² "+sg(-a*s,"x")+" "+sg(R(1,9),"")+" = 0";c=s}else{r=R(-9,9)||4;q="Produit des racines de "+co(a)+"x² "+sg(R(1,9),"x")+" "+sg(a*r,"")+" = 0";c=r}}
else if(t==4){x=R(-9,9);a=R(2,9);b=R(1,20)*(R(0,1)?1:-1);q="Résoudre "+a+"x "+sg(b,"")+" = "+(a*x+b);c=x}
else if(t==5){a=R(2,7);b=R(2,7);q="Dérivée de f(x) = "+a+"x³ + "+b+"x²";c=3*a+"x² + "+2*b+"x";w=sets(c,()=>(3*a+R(-2,2))+"x² + "+(2*b+R(-2,2))+"x")}
else if(t==6){a=R(1,4);b=R(-6,6)||2;k=R(1,6);q="f(x) = "+co(a)+"x² "+sg(b,"x")+" ; calculer f ′("+k+")";c=2*a*k+b}
else if(t==7){a=R(2,9);q="lim x→"+a+" (x² − "+a*a+") / (x − "+a+")";c=2*a}
else if(t==8){b=[2,3,5][R(0,2)];k=R(2,5);q="log"+"₂₃₅"[[2,3,5].indexOf(b)]+"("+b**k+")";c=k}
else if(t==9){a=R(-5,10);r=R(2,7);n=R(8,15);q="Suite arithmétique : u₁ = "+a+", raison "+r+". Calculer u"+n;c=a+(n-1)*r}
else if(t==10){a=R(1,5);r=R(2,3);n=R(4,6);q="Suite géométrique : u₁ = "+a+", raison "+r+". Calculer u"+n;c=a*r**(n-1)}
else if(t==11){n=R(5,9);k=R(2,3);q="Nombre de façons de choisir "+k+" éléments parmi "+n;c=k==2?n*(n-1)/2:n*(n-1)*(n-2)/6}
else if(t==12){const z=T[R(0,T.length-1)];q=z[0]+" = ?";c=z[1];w=sets(c,()=>V[R(0,7)])}
else if(t==13){a=R(1,3);k=R(-5,5)||2;b=-2*a*k;q="Abscisse du sommet de "+co(a)+"x² "+sg(b,"x")+" "+sg(R(1,9),"");c=k}
else if(t==14){x=R(-6,9);y=R(-6,9);q="x + y = "+(x+y)+" et x − y = "+(x-y)+". Calculer x × y";c=x*y}
else if(t==15){const z=[[3,4,5],[5,12,13],[8,15,17],[6,8,10],[7,24,25],[9,12,15]][R(0,5)];q=R(0,1)?"Hypoténuse d’un triangle rectangle de côtés "+z[0]+" et "+z[1]:"Module de "+z[0]+" + "+z[1]+"i";c=z[2]}
else if(t==16){k=3*R(1,4);if(R(0,1)){q="∫ de 0 à "+k+" de 2x dx";c=k*k}else{q="∫ de 0 à "+k+" de x² dx";c=k**3/3}}
else{a=R(1,9);b=R(1,9);q="Développer (x + "+a+")(x + "+b+")";c="x² + "+(a+b)+"x + "+a*b;w=sets(c,()=>"x² + "+(a+b+R(-3,3))+"x + "+(a*b+R(-4,4)))}
return mk(q,String(c),w||near(c))}

export const GENERATORS = {
  math() { const m = mathQ(); return { enonce: m.q, options: m.o, answer: m.a, explication: "Question générée automatiquement : refaites le calcul étape par étape pour vérifier." }; }
};
