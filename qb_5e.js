Q["5e"] = [
// 1 Mole
chap([
["L'unité de quantité de matière est :","la mole (mol)","le gramme (g)","le litre (L)","le kilogramme (kg)"],
["Le nombre d'Avogadro vaut :","6,02 × 10²³ mol⁻¹","6,02 × 10⁻²³ mol⁻¹","3 × 10⁸ mol⁻¹","9 × 10⁹ mol⁻¹"],
["La masse molaire s'exprime en :","g/mol","mol/g","g","L/mol"],
["La relation entre n, m et M est :","n = m / M","n = M / m","n = m × M","n = m + M"],
["Pour un gaz, n = V / V_m où V_m est :","le volume molaire","la masse molaire","la masse volumique","le volume du récipient"],
["Dans les conditions normales (0 °C, 1 atm), V_m vaut :","22,4 L/mol","24 L/mol","1 L/mol","6,02 L/mol"],
["Le volume molaire d'un gaz dépend :","de la température et de la pression","de la nature du gaz","de la masse du gaz","de la couleur du gaz"],
["La masse molaire de l'eau H₂O est :","18 g/mol","16 g/mol","17 g/mol","20 g/mol"],
["La masse molaire de CO₂ est :","44 g/mol","28 g/mol","32 g/mol","12 g/mol"],
["Une mole d'entités contient :","6,02 × 10²³ entités","1 entité","1 000 entités","22,4 entités"],
["L'équation d'état des gaz parfaits s'écrit :","P V = n R T","P = n R T V","P V = n T / R","P / V = n R T"],
["Dans P V = n R T, la température s'exprime en :","kelvins (K)","degrés Celsius","joules","pascals"]
,
["La combustion complète d'un hydrocarbure dans le dioxygène donne :","du dioxyde de carbone et de l'eau","du carbone et du dihydrogène","du monoxyde de carbone seulement","du dioxygène et de l'eau"],
["Une combustion est incomplète lorsque :","le dioxygène est en quantité insuffisante","le combustible est gazeux","la flamme est bleue","il se forme seulement CO₂ et H₂O"],
["Une combustion incomplète peut produire :","du carbone (suie) et du monoxyde de carbone","uniquement de l'eau","du dioxygène","de l'azote"],
["Le gaz qui trouble l'eau de chaux est :","le dioxyde de carbone","le dioxygène","le dihydrogène","la vapeur d'eau"],
["Équation de la combustion complète du méthane :","CH₄ + 2 O₂ → CO₂ + 2 H₂O","CH₄ + O₂ → CO₂ + H₂O","CH₄ + 2 O₂ → C + 2 H₂O","2 CH₄ + O₂ → 2 CO + 4 H₂"],
["La composition centésimale massique d'un composé donne :","le pourcentage en masse de chaque élément","le nombre de moles de chaque élément","le volume molaire","la masse d'une molécule"]
],[
()=>{const m=ri(1,200),M=pick([12,16,18,28,32,44,58,40,36.5,98]);return N(`Quantité de matière contenue dans ${m} g d'une espèce de masse molaire ${fx(M)} g/mol :`,m/M,"mol",[m*M,M/m,m/(2*M)])},
()=>{const n=ri(0.05,10,0.05),M=pick([12,16,18,28,32,44,58,40,36.5,98]);return N(`Masse de ${fx(n)} mol d'une espèce de masse molaire ${fx(M)} g/mol :`,n*M,"g",[n/M,M/n,n+M])},
()=>{const V=ri(0.5,100,0.5),Vm=pick([22.4,24,25]);return N(`Quantité de matière contenue dans ${fx(V)} L de gaz (V_m = ${fx(Vm)} L/mol) :`,V/Vm,"mol",[V*Vm,Vm/V,V/10])},
()=>{const n=ri(0.05,10,0.05),Vm=pick([22.4,24]);return N(`Volume occupé par ${fx(n)} mol de gaz (V_m = ${fx(Vm)} L/mol) :`,n*Vm,"L",[n/Vm,Vm/n,n*Vm/10])},
()=>{const n=ri(0.01,5,0.01);return N(`Nombre de molécules dans ${fx(n)} mol (N_A = 6,02 × 10²³ mol⁻¹) :`,n*6.02e23,"",[6.02e23/n,n*6.02e22,n*6.02e24])},
()=>{const [c,h,o]=pick([[1,4,0],[2,6,0],[3,8,0],[4,10,0],[5,12,0],[2,4,0],[3,6,0],[1,4,1],[2,6,1],[3,8,1],[4,10,1],[1,2,2],[2,4,2],[3,6,2],[3,6,1],[6,12,6],[2,4,1],[6,6,0],[7,8,0]]);const M=12*c+h+16*o;return N(`Masse molaire de C${c>1?"<sub>"+c+"</sub>":""}H<sub>${h}</sub>${o?"O"+(o>1?"<sub>"+o+"</sub>":""):""} (C = 12 ; H = 1 ; O = 16 g/mol) :`,M,"g/mol",[12*c+16*o,M+16,c+h+o])},
()=>{const n=ri(0.1,5,0.1),T=ri(273,373),V=ri(1,50);const P=n*8.31*T/(V*1e-3);return N(`${fx(n)} mol de gaz parfait occupent ${V} L à ${T} K (R = 8,31 SI). Pression :`,P,"Pa",[P/1000,n*8.31*T/V,P*10])},
()=>{const m=ri(1,100),M=pick([28,32,44,16]),Vm=pick([22.4,24]);return N(`Volume occupé par ${m} g d'un gaz de masse molaire ${M} g/mol (V_m = ${fx(Vm)} L/mol) :`,m/M*Vm,"L",[m*Vm/10,M/m*Vm,m/(M*Vm)])},
()=>{const n=ri(1,6);const M=12*n+2*n+2;return N(`Pourcentage massique de carbone dans l'alcane C${n>1?n:""}H${2*n+2} (C = 12 ; H = 1 g/mol) :`,1200*n/M,"%",[100*(2*n+2)/M,100*n/(3*n+2),1200/M])},
()=>{const n=ri(1,5),m=ri(1,20)/10*(14*n+2)/1;const nm=m/(14*n+2);return N(`Combustion complète de ${fx(m)} g d'alcane C${n>1?n:""}H${2*n+2} (M = ${14*n+2} g/mol). Volume de CO₂ formé (V_m = 24 L/mol) :`,nm*n*24,"L",[nm*24,nm*(n+1)*24,nm*n*22.4/2])},
()=>{const n=ri(1,4);const v=ri(1,10);return N(`Volume de dioxygène nécessaire pour brûler complètement ${v} L de C${n>1?n:""}H${2*n+2} gazeux (mêmes conditions) :`,v*(3*n+1)/2,"L",[v*n,v*(n+1),v*(2*n+2)])}

]),
// 2 Atome et élément
chap([
["Le noyau d'un atome contient :","des protons et des neutrons","des électrons","seulement des électrons et des protons","rien"],
["Le numéro atomique Z représente :","le nombre de protons","le nombre de neutrons","le nombre de nucléons","la masse de l'atome"],
["Le nombre de masse A représente :","le nombre de nucléons","le nombre d'électrons","le nombre de protons seulement","le nombre de couches"],
["Un atome est électriquement neutre car :","il a autant d'électrons que de protons","il n'a pas d'électrons","il a autant de neutrons que de protons","son noyau est neutre"],
["La charge élémentaire vaut :","1,6 × 10⁻¹⁹ C","9,1 × 10⁻³¹ C","6,02 × 10²³ C","1 C"],
["Des isotopes ont :","le même Z et des A différents","le même A et des Z différents","le même nombre de neutrons","des propriétés chimiques différentes"],
["La couche K peut contenir au maximum :","2 électrons","8 électrons","18 électrons","1 électron"],
["La couche L peut contenir au maximum :","8 électrons","2 électrons","18 électrons","32 électrons"],
["Les électrons de la couche externe sont appelés :","électrons de valence","électrons du noyau","neutrons","nucléons"],
["Les éléments d'une même colonne du tableau périodique ont :","le même nombre d'électrons externes","le même nombre de couches","la même masse","le même nombre de neutrons"],
["Les gaz nobles sont stables car :","leur couche externe est saturée","ils n'ont pas d'électrons","ils sont lourds","ils sont gazeux"],
["Un élément chimique est caractérisé par :","son numéro atomique Z","son nombre de neutrons","sa masse","son état physique"],
["La masse de l'atome est concentrée dans :","le noyau","le nuage électronique","la couche externe","les électrons"],
["Le chlore (Z = 17) a pour structure électronique :","K² L⁸ M⁷","K² L⁷","K² L⁸ M⁸","K⁸ L⁸ M¹"]
],[
()=>{const Z=ri(1,20),A=Z+ri(Z>1?Z-2:0,Z+4);return N(`Un atome a Z = ${Z} et A = ${A}. Nombre de neutrons :`,A-Z,"",[A,Z,A+Z])},
()=>{const Z=ri(1,20);return N(`Un atome neutre a Z = ${Z}. Nombre d'électrons :`,Z,"",[2*Z,Z+1,Z-1])},
()=>{const Z=ri(1,30);return N(`Charge du noyau d'un atome de numéro atomique Z = ${Z} (e = 1,6 × 10⁻¹⁹ C) :`,Z*1.6e-19,"C",[1.6e-19,Z*1.6e-18,1.6e-19/Z])},
()=>{const Z=ri(1,18);const s=[];let r=Z;for(const c of [2,8,8]){const k=Math.min(c,r);if(k>0)s.push(k);r-=k;}const L=["K","L","M"];const f=a=>a.map((x,i)=>L[i]+"<sup>"+x+"</sup>").join(" ");const n=s.length-1;const w1=s.slice();w1[n]++;const w2=s.slice();if(w2[n]>1)w2[n]--;else w2[n]+=2;const w3=s.slice();w3[0]++;if(n>0){if(w3[n]>1)w3[n]--;else w3[n]+=1}return T(`Structure électronique de l'atome de Z = ${Z} :`,f(s),[f(w1),f(w2),f(w3),f(s.slice(0,n).concat([s[n]+3]))])},
()=>{const Z=ri(3,18);let r=Z;const s=[];for(const c of [2,8,8]){const k=Math.min(c,r);if(k>0)s.push(k);r-=k;}const v=s[s.length-1];return N(`Nombre d'électrons de valence de l'atome de Z = ${Z} :`,v,"",[Z,s.length,8-v||2])},
()=>{const Z=ri(3,18);let r=Z;const s=[];for(const c of [2,8,8]){const k=Math.min(c,r);if(k>0)s.push(k);r-=k;}return N(`L'atome de Z = ${Z} se trouve dans quelle période (ligne) du tableau ?`,s.length,"",[s.length+1,Z,s[s.length-1]])},
()=>{const A=ri(1,60);return N(`Masse approchée d'un atome de ${A} nucléons (m_nucléon ≈ 1,67 × 10⁻²⁷ kg) :`,A*1.67e-27,"kg",[1.67e-27,A*1.67e-26,A*9.1e-31])},
()=>{const m=ri(1,100),A=pick([12,16,23,27,32,35,40,56,64]);return N(`Nombre d'atomes dans ${m} g d'un élément de masse molaire ${A} g/mol (N_A = 6,02 × 10²³) :`,m/A*6.02e23,"",[m*A*6.02e23,m*6.02e23,6.02e23/(m*A)])}
]),
// 3 Molécules et ions
chap([
["Une liaison covalente est :","la mise en commun d'un doublet d'électrons","un transfert d'électrons","une attraction entre noyaux","une liaison métallique"],
["La règle de l'octet : un atome tend à avoir :","8 électrons sur sa couche externe","2 électrons au total","8 protons","8 neutrons"],
["La règle du duet concerne :","les atomes de petit Z (H, He, Li…)","tous les atomes","les gaz nobles lourds","les métaux"],
["Un cation est :","un ion positif","un ion négatif","un atome neutre","une molécule"],
["Un anion est :","un ion négatif","un ion positif","un atome neutre","un noyau"],
["Un atome qui perd des électrons devient :","un cation","un anion","un isotope","une molécule"],
["L'ion sodium a pour formule :","Na⁺","Na⁻","Na²⁺","Na"],
["L'ion chlorure a pour formule :","Cl⁻","Cl⁺","Cl₂","Cl²⁻"],
["La liaison ionique résulte :","de l'attraction entre ions de charges opposées","de la mise en commun d'électrons","de l'attraction entre deux anions","du partage de neutrons"],
["Le chlorure de sodium solide a pour formule statistique :","NaCl","Na₂Cl","NaCl₂","Na⁺Cl₂"],
["Le nombre de liaisons covalentes de l'oxygène est :","2","1","3","4"],
["Le nombre de liaisons covalentes du carbone est :","4","2","3","1"],
["L'électronégativité d'un atome traduit :","sa tendance à attirer les électrons d'une liaison","sa masse","son nombre de neutrons","sa taille seulement"],
["Une liaison entre deux atomes d'électronégativités très différentes est :","polarisée","non polarisée","impossible","métallique"],
["L'ion sulfate a pour formule :","SO₄²⁻","SO₄⁻","SO₃²⁻","S²⁻"],
["L'ion hydroxyde a pour formule :","HO⁻","H⁺","H₃O⁺","O²⁻"]
],[
()=>{const c=ri(1,8),h=2*c+2;return N(`Nombre total de liaisons covalentes dans l'alcane C${c>1?"<sub>"+c+"</sub>":""}H<sub>${h}</sub> :`,(4*c+h)/2,"",[c+h,4*c,(4*c+h)])},
()=>{const ions=[["Na⁺",1],["K⁺",1],["Ca²⁺",2],["Mg²⁺",2],["Al³⁺",3],["Fe³⁺",3],["Cu²⁺",2]],an=[["Cl⁻",1],["SO₄²⁻",2],["NO₃⁻",1],["O²⁻",2],["HO⁻",1],["PO₄³⁻",3]];const [c,p]=pick(ions),[a,q]=pick(an);const g=(x,y)=>{while(y){[x,y]=[y,x%y]}return x};const d=g(p,q);return N(`Dans le composé ionique formé de ${c} et ${a}, combien y a-t-il d'ions ${c} pour ${p/d} ion(s) ${a} ?`,q/d,"",[p/d,p*q,1+q/d])},
()=>{const Z=pick([[3,"Li"],[11,"Na"],[19,"K"],[4,"Be"],[12,"Mg"],[20,"Ca"],[13,"Al"]]);const v={3:1,11:1,19:1,4:2,12:2,20:2,13:3}[Z[0]];return N(`L'atome ${Z[1]} (Z = ${Z[0]}) perd ses électrons de valence. Charge de l'ion obtenu (en e) :`,v,"e",[-v,v+1,8-v])},
()=>{const Z=pick([[9,"F"],[17,"Cl"],[8,"O"],[16,"S"],[7,"N"]]);const v={9:1,17:1,8:2,16:2,7:3}[Z[0]];return N(`L'atome ${Z[1]} (Z = ${Z[0]}) gagne des électrons pour respecter l'octet. Combien en gagne-t-il ?`,v,"",[8-v,v+1,Z[0]-8])},
()=>{const [X,Z,q]=pick([["Li",3,1],["Be",4,2],["Na",11,1],["Mg",12,2],["Al",13,3],["K",19,1],["Ca",20,2],["N",7,-3],["O",8,-2],["F",9,-1],["S",16,-2],["Cl",17,-1],["P",15,-3]]);return N(`L'ion monoatomique de l'élément ${X} (Z = ${Z}) porte la charge ${q>0?"+":"−"}${Math.abs(q)}e. Nombre d'électrons de cet ion :`,Z-q,"",[Z+q,Z,Math.abs(q)])},
()=>{const n=ri(0.01,3,0.01);return N(`Nombre d'ions Cl⁻ dans ${fx(n)} mol de CaCl₂ (N_A = 6,02 × 10²³) :`,2*n*6.02e23,"",[n*6.02e23,n*6.02e22,6.02e23/n])},
()=>{const c=ri(2,8),d=ri(0,Math.min(2,c-1)),h=2*c+2-2*d;return N(`Nombre de doublets liants dans la molécule C${c>1?"<sub>"+c+"</sub>":""}H<sub>${h}</sub> qui contient ${d} double(s) liaison(s) C=C (une double liaison compte 2 doublets) :`,(4*c+h)/2,"",[c+h,(4*c+h)/2-d,4*c+h])},
()=>{const C=pick([["NaCl",58.5],["KCl",74.5],["CaCl₂",111],["MgCl₂",95],["Na₂SO₄",142],["CuSO₄",159.5],["KNO₃",101]]),m=ri(1,100);return N(`Quantité de matière contenue dans ${m} g de ${C[0]} (M = ${fx(C[1])} g/mol) :`,m/C[1],"mol",[m*C[1],C[1]/m,m/(2*C[1])])},
()=>{const C=pick([["NaCl",58.5],["KCl",74.5],["CaCl₂",111],["Na₂SO₄",142],["CuSO₄",159.5]]),n=ri(0.01,2,0.01);return N(`Masse de ${fx(n)} mol de ${C[0]} (M = ${fx(C[1])} g/mol) :`,n*C[1],"g",[n/C[1],C[1]/n,n*C[1]/2])},
()=>{const n=ri(0.01,3,0.01);return N(`Nombre d'ions Cl⁻ dans ${fx(n)} mol de NaCl (N_A = 6,02 × 10²³) :`,n*6.02e23,"",[2*n*6.02e23,n*6.02e22,6.02e23/n])}
]),
// 4 Ions en solution
chap([
["L'électrolyse d'une solution de chlorure de sodium donne à l'anode :", "du dichlore", "du dihydrogène", "du sodium métallique", "de l'hydroxyde de sodium"],
["L'électrolyse d'une solution de chlorure de sodium donne à la cathode :", "du dihydrogène et des ions HO⁻", "du dichlore", "du sodium métallique", "du dioxygène"],
["Une solution électrolytique conduit le courant grâce :","aux ions","aux électrons libres","aux molécules neutres","aux neutrons"],
["L'eau sucrée est :","non conductrice (pas d'ions)","très conductrice","une solution ionique","un métal"],
["Le test des ions chlorure se fait avec :","le nitrate d'argent (précipité blanc)","la soude","le chlorure de baryum","le sulfate de cuivre"],
["Le test des ions Cu²⁺ avec la soude donne un précipité :","bleu","blanc","rouille","vert"],
["Le test des ions Fe²⁺ avec la soude donne un précipité :","vert","bleu","rouille","blanc"],
["Le test des ions Fe³⁺ avec la soude donne un précipité :","rouille","vert","bleu","noir"],
["Le test des ions sulfate se fait avec :","le chlorure de baryum (précipité blanc)","le nitrate d'argent","la soude","la phénolphtaléine"],
["Une solution ionique est électriquement :","neutre","positive","négative","variable"],
["La dissolution de NaCl dans l'eau donne :","Na⁺ et Cl⁻","Na et Cl₂","NaCl solide","Na⁻ et Cl⁺"],
["Lors de l'électrolyse, les cations se dirigent vers :","la cathode (−)","l'anode (+)","les deux électrodes","aucune électrode"],
["Le produit ionique de l'eau à 25 °C vaut :","10⁻¹⁴","10⁻⁷","7","14"],
["Dans une solution, la concentration molaire d'un ion s'exprime en :","mol/L","g","mol","L/mol"]
],[
()=>{const C=ri(0.01,1,0.01);return N(`On dissout du chlorure de calcium CaCl₂ à ${fx(C)} mol/L. Concentration des ions Cl⁻ :`,2*C,"mol/L",[C,C/2,3*C])},
()=>{const C=ri(0.01,1,0.01);return N(`Solution de sulfate d'aluminium Al₂(SO₄)₃ à ${fx(C)} mol/L. Concentration des ions SO₄²⁻ :`,3*C,"mol/L",[2*C,C,5*C])},
()=>{const C=ri(0.01,1,0.01);return N(`Solution de sulfate d'aluminium Al₂(SO₄)₃ à ${fx(C)} mol/L. Concentration des ions Al³⁺ :`,2*C,"mol/L",[3*C,C,5*C])},
()=>{const m=ri(1,60),V=ri(0.1,2,0.1);return N(`On dissout ${m} g de NaCl (M = 58,5 g/mol) dans ${fx(V)} L. Concentration en ions Na⁺ :`,m/58.5/V,"mol/L",[m/V,m/58.5*V,2*m/58.5/V])},
()=>{const C=ri(0.01,0.5,0.01),V=ri(50,500,50);return N(`Quantité d'ions Cl⁻ dans ${V} mL de solution de NaCl à ${fx(C)} mol/L :`,C*V/1000,"mol",[C*V,C/V,2*C*V/1000])},
()=>{const C1=ri(0.1,2,0.1),V1=ri(5,50,5),V2=pick([100,200,250,500]);return N(`On dilue ${V1} mL d'une solution à ${fx(C1)} mol/L jusqu'à ${V2} mL. Nouvelle concentration :`,C1*V1/V2,"mol/L",[C1*V2/V1,C1,C1*V1])},
()=>{const p=ri(1,13);return N(`Solution à 25 °C où [H₃O⁺] = 10⁻${p} mol/L. Concentration [HO⁻] :`,10**(p-14),"mol/L",[10**(-p),10**(14-p),10**(-14)])}
]),
// 5 Acides, basiques, neutres
chap([
["Une solution est acide à 25 °C si :","[H₃O⁺] > [HO⁻]","[H₃O⁺] < [HO⁻]","[H₃O⁺] = [HO⁻]","elle ne contient pas d'ions"],
["Le pH est défini par :","pH = −log[H₃O⁺]","pH = log[H₃O⁺]","pH = [H₃O⁺]","pH = 14 + [HO⁻]"],
["À 25 °C, une solution neutre a :","pH = 7","pH = 0","pH = 14","pH = 1"],
["Le BBT est jaune en milieu :","acide","basique","neutre","quelconque"],
["Le BBT est bleu en milieu :","basique","acide","neutre","incolore"],
["La phénolphtaléine est rose en milieu :","basique","acide","neutre","incolore"],
["La réaction entre un acide et une base s'appelle :","neutralisation","oxydation","combustion","électrolyse"],
["L'équation de la neutralisation acide fort – base forte est :","H₃O⁺ + HO⁻ → 2 H₂O","H⁺ + Cl⁻ → HCl","Na⁺ + HO⁻ → NaOH","H₂O → H⁺ + HO⁻"],
["À l'équivalence d'un dosage acide fort – base forte, le pH vaut :","7","0","14","1"],
["Une solution d'acide chlorhydrique contient :","H₃O⁺ et Cl⁻","Na⁺ et HO⁻","seulement HCl","Na⁺ et Cl⁻"],
["L'hydroxyde de sodium (soude) en solution contient :","Na⁺ et HO⁻","H₃O⁺ et Cl⁻","seulement NaOH moléculaire","Na⁻ et OH⁺"],
["Si le pH diminue d'une unité, [H₃O⁺] est :","multipliée par 10","divisée par 10","multipliée par 2","inchangée"]
],[
()=>{const p=ri(1,6);return N(`Une solution a [H₃O⁺] = 10⁻${p} mol/L. Son pH :`,p,"",[14-p,-p,p+1])},
()=>{const p=ri(8,13);return N(`Une solution basique a [HO⁻] = 10⁻${14-p} mol/L à 25 °C. Son pH :`,p,"",[14-p,p-1,7])},
()=>{const p=ri(1,13);return N(`Une solution a un pH = ${p}. Concentration [H₃O⁺] :`,10**-p,"mol/L",[10**(p-14),10**p,p/10])},
()=>{const p=ri(1,5),k=pick([10,100,1000]);return N(`On dilue ${k} fois une solution d'acide fort de pH ${p}. Nouveau pH :`,p+Math.log10(k),"",[p,p-Math.log10(k),p*Math.log10(k)])},
()=>{const C=ri(0.01,0.5,0.01),Va=ri(10,50,5),Cb=ri(0.01,0.5,0.01);return N(`On dose ${Va} mL d'acide chlorhydrique à ${fx(C)} mol/L par de la soude à ${fx(Cb)} mol/L. Volume de soude à l'équivalence :`,C*Va/Cb,"mL",[Cb*Va/C,C*Cb*Va,Va])},
()=>{const Cb=ri(0.01,0.5,0.01),Vb=ri(5,30,0.5),Va=ri(10,30,5);return N(`${Va} mL d'acide fort sont neutralisés par ${fx(Vb)} mL de base forte à ${fx(Cb)} mol/L. Concentration de l'acide :`,Cb*Vb/Va,"mol/L",[Cb*Va/Vb,Cb,Va/(Cb*Vb)])},
()=>{const p=ri(0,14,0.5);return T(`À 25 °C, une solution de pH = ${fx(p)} est :`,p<7?"acide":p>7?"basique":"neutre",p<7?["basique","neutre","saturée"]:p>7?["acide","neutre","saturée"]:["acide","basique","concentrée"])}
]),
// 6 Forces, poids, tension ressort
chap([
["L'unité de la force dans le SI est :","le newton","le kilogramme","le joule","le pascal"],
["La tension d'un ressort s'écrit :","T = k |Δℓ|","T = k / Δℓ","T = Δℓ / k","T = k + Δℓ"],
["La constante de raideur k s'exprime en :","N/m","N","m/N","kg/m"],
["Le poids d'un corps est une force :","à distance","de contact","répartie seulement sur la surface","magnétique"],
["La réaction d'un support sans frottement est :","perpendiculaire au support","parallèle au support","verticale vers le bas","nulle"],
["Selon le principe des actions réciproques, si A exerce F sur B, alors B exerce sur A :","une force opposée de même intensité","une force plus faible","aucune force","une force de même sens"],
["Un ressort à spires non jointives :","peut être allongé ou comprimé","ne peut être qu'allongé","ne se déforme pas","n'a pas de constante de raideur"],
["La tension d'un fil est dirigée :","le long du fil, du point d'attache vers le fil","perpendiculairement au fil","verticalement vers le bas","dans le sens opposé au fil"],
["Le poids d'un corps est vertical et dirigé :","vers le bas","vers le haut","horizontalement","vers le nord"],
["Une force est représentée par :","un vecteur","un scalaire seulement","un point","un cercle"],
["Le dynamomètre mesure :","l'intensité d'une force","la masse","le volume","la pression"],
["La valeur de g dépend :","du lieu (altitude, latitude)","de la masse de l'objet","de la forme de l'objet","de la couleur"]
],[
()=>{const k=ri(5,200,5),x=ri(0.5,20,0.5);return N(`Un ressort de raideur ${k} N/m est allongé de ${fx(x)} cm. Tension :`,k*x/100,"N",[k*x,k/x,k*x/10])},
()=>{const k=ri(10,200,10),m=ri(50,1000,50);return N(`On accroche une masse de ${m} g à un ressort de raideur ${k} N/m (g = 10 N/kg). Allongement à l'équilibre :`,m/1000*10/k*100,"cm",[m*10/k,k/(m*10)*100,m/k])},
()=>{const T=ri(1,20,0.5),x=ri(1,20,0.5);return N(`Un ressort allongé de ${fx(x)} cm exerce une tension de ${fx(T)} N. Constante de raideur :`,T/(x/100),"N/m",[T*x,T/x,x/T*100])},
()=>{const l0=ri(10,30),l=l0+ri(1,15),k=ri(10,100,10);return N(`Un ressort de longueur à vide ${l0} cm mesure ${l} cm. Raideur ${k} N/m. Tension :`,k*(l-l0)/100,"N",[k*l/100,k*(l-l0),k*l0/100])},
()=>{const m=ri(0.1,20,0.1),g=pick([9.8,9.81,10]);return N(`Poids d'un corps de ${fx(m)} kg (g = ${fx(g)} N/kg) :`,m*g,"N",[m/g,m+g,m*g*10])},
()=>{const F=ri(1,50),e=pick([1,2,5,10]);return N(`Une force de ${F} N est représentée à l'échelle 1 cm ↔ ${e} N. Longueur du vecteur :`,F/e,"cm",[F*e,e/F,F/e+1])},
()=>{const m=ri(50,500,50),l0=ri(10,20),k=ri(20,100,10);const l=l0+m/1000*10/k*100;return N(`Ressort (ℓ₀ = ${l0} cm, k = ${k} N/m) ; on suspend ${m} g (g = 10 N/kg). Longueur à l'équilibre :`,l,"cm",[l0,l-l0,l0+m/k])}
]),
// 7 Pression et Archimède
chap([
["La pression se calcule par :","p = F / S","p = F × S","p = S / F","p = F + S"],
["L'unité SI de pression est :","le pascal (Pa)","le newton","le bar seulement","le joule"],
["1 bar est égal à :","10⁵ Pa","10³ Pa","1 Pa","10 Pa"],
["La pression atmosphérique normale vaut environ :","1,013 × 10⁵ Pa","1 Pa","10³ Pa","10¹⁰ Pa"],
["Dans un liquide, la pression augmente avec :","la profondeur","l'altitude","la surface du récipient","la forme du récipient"],
["La poussée d'Archimède est dirigée :","verticalement vers le haut","verticalement vers le bas","horizontalement","dans le sens du courant"],
["La poussée d'Archimède a pour intensité :","le poids du fluide déplacé","le poids du corps immergé","la masse du corps","le volume du corps"],
["Un corps flotte si :","la poussée équilibre son poids avant immersion totale","son poids est supérieur à la poussée","il est en fer","il est plus lourd que l'eau"],
["La différence de pression entre deux points d'un liquide s'écrit :","Δp = ρ g h","Δp = ρ / g h","Δp = g / ρ h","Δp = ρ + g + h"],
["On mesure la pression atmosphérique avec :","un baromètre","un manomètre à eau seulement","un thermomètre","un dynamomètre"],
["Le poids apparent d'un corps immergé est :","P − F_A","P + F_A","F_A − P","P × F_A"],
["Les skis empêchent de s'enfoncer dans la neige car :","ils augmentent la surface pressée","ils diminuent le poids","ils augmentent la pression","ils réchauffent la neige"]
],[
()=>{const F=ri(10,2000,10),S=ri(0.01,2,0.01);return N(`Une force de ${F} N s'exerce sur ${fx(S)} m². Pression :`,F/S,"Pa",[F*S,S/F,F/S/1000])},
()=>{const h=ri(0.5,50,0.5),r=pick([1000,1030,800,13600]);return N(`Différence de pression entre la surface et ${fx(h)} m de profondeur dans un liquide de masse volumique ${r} kg/m³ (g = 10 N/kg) :`,r*10*h,"Pa",[r*h,r*10/h,r*10*h/1000])},
()=>{const V=ri(10,2000,10),r=pick([1000,800,1030]);return N(`Un corps de ${V} cm³ est totalement immergé dans un liquide de ${r} kg/m³ (g = 10 N/kg). Poussée d'Archimède :`,r*V*1e-6*10,"N",[r*V*10,V/100,r*V*1e-6])},
()=>{const P=ri(5,50,0.5),F=+(P*ri(0.1,0.9,0.05)).toFixed(2);return N(`Un corps de poids ${fx(P)} N subit une poussée de ${fx(F)} N dans l'eau. Poids apparent :`,P-F,"N",[P+F,F,P])},
()=>{const P=ri(5,50,0.5),Pa=+(P*ri(0.3,0.95,0.05)).toFixed(2);return N(`Un corps pèse ${fx(P)} N dans l'air et ${fx(Pa)} N dans l'eau (ρ = 1000 kg/m³, g = 10 N/kg). Son volume :`,(P-Pa)/(1000*10)*1e6,"cm³",[(P-Pa)*1000,P/10000*1e6,Pa/10000*1e6])},
()=>{const rc=ri(200,900,50),rf=1000;return N(`Un bois de masse volumique ${rc} kg/m³ flotte sur l'eau. Fraction immergée de son volume :`,100*rc/rf,"%",[100-100*rc/rf,rc/10,100*rf/rc])},
()=>{const p=ri(0.5,5,0.1);return N(`Convertir ${fx(p)} bar en Pa :`,p*1e5,"Pa",[p*1e3,p*1e4,p*1e6])},
()=>{const m=ri(20,100),S=ri(100,600,10);return N(`Une personne de ${m} kg se tient sur une surface de ${S} cm² (g = 10 N/kg). Pression exercée sur le sol :`,m*10/(S*1e-4),"Pa",[m*10/S,m/(S*1e-4),m*10*S])}
]),
// 8 Équilibre d'un solide
chap([
["Un solide soumis à deux forces est en équilibre si :","les forces sont opposées (même droite, même intensité, sens contraires)","les forces sont de même sens","les forces sont perpendiculaires","une force est nulle"],
["Un solide soumis à trois forces non parallèles est en équilibre si :","les forces sont concourantes et leur somme vectorielle est nulle","les forces sont parallèles","deux forces sont nulles","les forces ont la même intensité"],
["Un solide est immobile sur un plan incliné avec frottement, sans fil. La réaction totale du plan est :","verticale, vers le haut, opposée au poids","perpendiculaire au plan","parallèle au plan","nulle"],
["Sans frottement, la réaction d'un plan incliné est :","perpendiculaire au plan","verticale","horizontale","parallèle au plan"],
["Un solide posé seul sur un plan incliné sans frottement :","glisse : il n'est pas en équilibre","reste en équilibre","monte le long du plan","n'a plus de poids"],
["Un solide immobile sur un plan incliné avec frottement tend à descendre. La force de frottement est :","parallèle au plan, vers le haut","parallèle au plan, vers le bas","verticale","perpendiculaire au plan"],
["Un solide immobile sur un plan incliné avec frottement, sans fil, vérifie :","f = P sin α","f = P cos α","f = P","f = 0"],
["Un fil fait monter un solide sur un plan incliné rugueux. Au moment où il commence à monter :","T = P sin α + f","T = P sin α − f","T = P cos α","T = f"],
["Un solide est suspendu à un fil et plongé dans l'eau. La tension du fil est :","T = P − F_A","T = P + F_A","T = F_A","T = P"],
["Un ballon plein d'air est retenu au fond de l'eau par un fil. La tension du fil est :","T = F_A − P","T = P − F_A","T = P + F_A","T = 0"],
["Un solide est dans l'eau, sur un plan incliné sans frottement, retenu par un fil. La tension est :","T = (P − F_A) sin α","T = P sin α","T = (P − F_A) cos α","T = F_A sin α"],
["Le moment d'une force par rapport à un axe vaut :","M = F × d","M = F / d","M = d / F","M = F + d"],
["Dans M = F × d, d est :","la distance de l'axe à la droite d'action de la force","la longueur du solide","le déplacement","le diamètre"],
["L'unité du moment d'une force est :","N·m","N","J/s","kg·m"],
["Une force dont la droite d'action passe par l'axe a un moment :","nul","maximal","négatif toujours","infini"],
["Le théorème des moments : à l'équilibre, la somme des moments :","est nulle","est égale au poids","est maximale","est positive"],
["Un couple de forces est formé de :","deux forces opposées non colinéaires","deux forces de même sens","une seule force","trois forces concourantes"],
["Le moment d'un couple vaut :","F × d (d : distance entre les droites d'action)","2F","F / d","nul"],
["Pour desserrer un écrou plus facilement, on utilise une clé :","plus longue","plus courte","plus légère","en plastique"],
["La condition d'équilibre de translation est :","la somme vectorielle des forces est nulle","la somme des moments est maximale","le poids est nul","les forces sont parallèles"],
["Le centre de gravité d'une tige homogène est :","en son milieu","à une extrémité","hors de la tige","au tiers de la tige"]
],[
()=>{const F=ri(1,100),d=ri(0.05,2,0.05);return N(`Moment d'une force de ${F} N dont la droite d'action est à ${fx(d)} m de l'axe :`,F*d,"N·m",[F/d,d/F,F+d])},
()=>{const F1=ri(5,100,5),d1=ri(0.1,1,0.05),d2=ri(0.1,1,0.05);return N(`Levier en équilibre : F₁ = ${F1} N à ${fx(d1)} m de l'axe. Force F₂ nécessaire à ${fx(d2)} m de l'autre côté :`,F1*d1/d2,"N",[F1*d2/d1,F1,F1*d1*d2])},
()=>{const F=ri(10,200,10),d=ri(0.1,1,0.05),a=ri(10,80,5);const M=F*d*Math.sin(a*Math.PI/180);return N(`Une force de ${F} N est appliquée à ${fx(d)} m de l'axe, en faisant un angle de ${a}° avec la tige. Moment (M = F × d × sin α) :`,M,"N·m",[F*d,F*d*Math.cos(a*Math.PI/180),F*d/Math.sin(a*Math.PI/180)])},
()=>{const F=ri(1,50),d=ri(0.05,1,0.05);return N(`Moment d'un couple de deux forces de ${F} N dont les droites d'action sont distantes de ${fx(d)} m :`,F*d,"N·m",[2*F*d,F/d,F*d/2])},
()=>{const P=ri(10,100,5),a=ri(10,60,5);const T=P/Math.cos(a*Math.PI/180);return N(`Un objet de poids ${P} N est maintenu sur un plan incliné de ${a}° sans frottement par un fil parallèle au plan. Tension du fil (T = P sin α) :`,P*Math.sin(a*Math.PI/180),"N",[P*Math.cos(a*Math.PI/180),P,T])},
()=>{const P=ri(10,100,5),a=ri(10,60,5);return N(`Même situation : objet de poids ${P} N sur un plan incliné de ${a}° sans frottement. Réaction du plan (R = P cos α) :`,P*Math.cos(a*Math.PI/180),"N",[P*Math.sin(a*Math.PI/180),P,P/Math.cos(a*Math.PI/180)])},
()=>{const m=ri(1,20),L=ri(0.5,4,0.5);return N(`Une tige homogène de ${m} kg et de ${fx(L)} m pivote autour d'une extrémité, horizontale (g = 10 N/kg). Moment de son poids :`,m*10*L/2,"N·m",[m*10*L,m*L/2,m*10/L])},
()=>{const P=ri(10,100,5),a=ri(10,35,5);return N(`Un solide de poids ${P} N est immobile, sans fil, sur un plan incliné de ${a}° avec frottement. Force de frottement :`,P*Math.sin(a*Math.PI/180),"N",[P*Math.cos(a*Math.PI/180),P,P*Math.tan(a*Math.PI/180)])},
()=>{const V=ri(100,900,100),P=V/100+ri(1,30);return N(`Un solide de poids ${P} N et de volume ${V} cm³ est suspendu à un fil et plongé entièrement dans l'eau (g = 10 N/kg). Tension du fil :`,P-V/100,"N",[P,P+V/100,V/100])}
]),
// 9 Interaction électrique
chap([
["Si plusieurs charges agissent sur une charge q, la force totale est :", "la somme vectorielle des forces exercées par chaque charge", "la plus grande des forces", "la somme des distances", "toujours nulle"],
["Deux charges de même signe :","se repoussent","s'attirent","n'interagissent pas","s'annulent"],
["Deux charges de signes contraires :","s'attirent","se repoussent","n'interagissent pas","s'annulent toujours"],
["La loi de Coulomb s'écrit :","F = k |q q'| / d²","F = k q q' d²","F = k / (q q' d)","F = q q' / k"],
["Dans la loi de Coulomb, k vaut :","9 × 10⁹ N·m²·C⁻²","6,67 × 10⁻¹¹ SI","1,6 × 10⁻¹⁹ SI","3 × 10⁸ SI"],
["L'unité de charge électrique est :","le coulomb (C)","l'ampère","le volt","le newton"],
["Le champ électrique s'exprime en :","V/m (ou N/C)","N","C","V"],
["La force électrique sur une charge q placée dans un champ E est :","F = q E","F = E / q","F = q / E","F = q + E"],
["Pour une charge positive, la force électrique a :","le même sens que le champ","le sens opposé au champ","une direction perpendiculaire","une valeur nulle"],
["Pour une charge négative, la force électrique a :","le sens opposé au champ","le même sens que le champ","une direction perpendiculaire","une valeur nulle"],
["Entre deux plaques parallèles chargées, le champ est :","uniforme","nul","radial","variable au hasard"],
["Les lignes de champ d'une charge ponctuelle positive sont :","radiales et sortantes","radiales et entrantes","circulaires","parallèles"],
["Un corps frotté qui a perdu des électrons devient :","chargé positivement","chargé négativement","neutre","magnétique"],
["Si la distance entre deux charges double, la force est :","divisée par 4","divisée par 2","multipliée par 2","inchangée"],
["Le champ entre deux plaques distantes de d et soumises à U vaut :","E = U / d","E = U × d","E = d / U","E = U + d"]
],[
()=>{const q=ri(1,9),q2=ri(1,9),d=ri(1,50);const F=9e9*q*1e-6*q2*1e-6/((d/100)**2);return N(`Force entre deux charges de ${q} μC et ${q2} μC distantes de ${d} cm (k = 9 × 10⁹ SI) :`,F,"N",[F*d/100,F/100,9e9*q*q2/(d*d)])},
()=>{const k=pick([2,3,4,5,10]);return N(`Si la distance entre deux charges est multipliée par ${k}, la force électrique est divisée par :`,k*k,"",[k,2*k,k**3])},
()=>{const q=ri(1,50),E=ri(100,10000,100);return N(`Une charge de ${q} nC est placée dans un champ de ${fx(E)} V/m. Intensité de la force :`,q*1e-9*E,"N",[q*E,q*1e-9/E,E/(q*1e-9)])},
()=>{const U=ri(10,2000,10),d=ri(0.5,20,0.5);return N(`Deux plaques parallèles distantes de ${fx(d)} cm sont soumises à ${U} V. Champ électrique :`,U/(d/100),"V/m",[U*d,U/d,U*d/100])},
()=>{const q=ri(1,9),d=ri(1,50);const E=9e9*q*1e-6/((d/100)**2);return N(`Champ créé par une charge de ${q} μC à ${d} cm (k = 9 × 10⁹ SI) :`,E,"V/m",[E*d/100,9e9*q/(d*d),E/1000])},
()=>{const n=ri(1,99)*1e10;return N(`Un corps a perdu ${fx(n)} électrons (e = 1,6 × 10⁻¹⁹ C). Sa charge :`,n*1.6e-19,"C",[-n*1.6e-19,n/1.6e-19,1.6e-19])},
()=>{const E=ri(1000,50000,1000),d=ri(1,10);return N(`Le champ entre deux plaques vaut ${fx(E)} V/m ; elles sont distantes de ${d} cm. Tension entre les plaques :`,E*d/100,"V",[E*d,E/d,E/(d/100)])}
]),
// 10 Intensité et tension
chap([
["L'intensité du courant est un débit de :","charges électriques","tension","énergie","résistance"],
["La relation entre charge, intensité et durée est :","Q = I × t","Q = I / t","Q = t / I","Q = I + t"],
["Dans un métal, le courant est dû au déplacement :","des électrons libres","des ions","des protons","des neutrons"],
["Le sens conventionnel du courant est :","opposé au sens de déplacement des électrons","celui des électrons","toujours de − vers + à l'extérieur","quelconque"],
["La tension U_AB est égale à :","V_A − V_B","V_B − V_A","V_A + V_B","V_A × V_B"],
["U_BA est égale à :","−U_AB","U_AB","2 U_AB","0"],
["Loi des mailles : dans une maille, la somme algébrique des tensions est :","nulle","maximale","égale à l'intensité","positive"],
["Loi des nœuds : la somme des intensités arrivant à un nœud est :","égale à la somme des intensités qui en partent","nulle","toujours double","plus grande que celles qui partent"],
["L'oscilloscope permet de visualiser :","une tension","une intensité directement","une masse","une résistance"],
["La masse d'un circuit est le point de potentiel :","de référence (pris égal à 0)","maximal","infini","négatif toujours"],
["1 C est égal à :","1 A × 1 s","1 V × 1 A","1 J × 1 s","1 N × 1 m"],
["Un courant continu a une intensité :","constante au cours du temps","qui change de sens","nulle","sinusoïdale"]
],[
()=>{const I=ri(0.01,5,0.01),t=ri(1,600);return N(`Charge transportée par un courant de ${fx(I)} A pendant ${t} s :`,I*t,"C",[I/t,t/I,I*t/60])},
()=>{const Q=ri(1,500),t=ri(1,100);return N(`Une charge de ${Q} C traverse un conducteur en ${t} s. Intensité :`,Q/t,"A",[Q*t,t/Q,Q/t/1000])},
()=>{const I=ri(0.1,5,0.1),t=ri(1,60);return N(`Nombre d'électrons traversant une section en ${t} s pour I = ${fx(I)} A (e = 1,6 × 10⁻¹⁹ C) :`,I*t/1.6e-19,"",[I*t*1.6e-19,I/1.6e-19,I*t/1.6e-18])},
()=>{const VA=ri(-12,12),VB=ri(-12,12);if(VA===VB)return N("V_A = 5 V et V_B = 2 V. U_AB :",3,"V",[-3,7,2.5]);return N(`V_A = ${VA} V et V_B = ${VB} V. Tension U_AB :`,VA-VB,"V",[VB-VA,VA+VB,Math.abs(VA)+Math.abs(VB)+1])},
()=>{const U=pick([6,9,12,24]),a=ri(1,U-2,0.5);return N(`Dans une maille, U_PN = ${U} V et U₁ = ${fx(a)} V (deux récepteurs en série). U₂ :`,U-a,"V",[U+a,a,U/2])},
()=>{const I=ri(0.5,3,0.1),a=+(I*ri(0.2,0.8,0.1)).toFixed(2),b=+(I*ri(0.05,0.15,0.05)).toFixed(2);if(a+b>=I)return N("I = 2 A arrive à un nœud ; I₁ = 0,5 A et I₂ = 0,7 A en repartent. I₃ :",0.8,"A",[3.2,1.2,0.2]);return N(`I = ${fx(I)} A arrive à un nœud ; I₁ = ${fx(a)} A et I₂ = ${fx(b)} A en repartent. I₃ :`,I-a-b,"A",[I+a+b,I-a,a+b])},
()=>{const k=ri(1,4,0.5),s=pick([0.5,1,2,5]);return N(`Sur un oscilloscope, une tension continue donne un décalage de ${fx(k)} divisions ; sensibilité ${fx(s)} V/div. Tension :`,k*s,"V",[k/s,s/k,k+s])}
]),
// 11 Dipôles passifs
chap([
["La conductance G d'un conducteur ohmique est :", "G = 1 / R", "G = R", "G = R I", "G = U R"],
["L'unité de la conductance est :", "le siemens (S)", "l'ohm (Ω)", "le watt (W)", "le farad (F)"],
["Des conducteurs ohmiques en parallèle ont une conductance équivalente :", "G_eq = G₁ + G₂", "1 / G_eq = 1 / G₁ + 1 / G₂", "G_eq = G₁ × G₂", "G_eq = G₁ − G₂"],
["La caractéristique d'une lampe à incandescence est :", "non linéaire et symétrique", "linéaire et symétrique", "non linéaire et non symétrique", "une droite horizontale"],
["Un dipôle passif :","ne produit pas d'énergie électrique","produit de l'énergie électrique","a une f.é.m.","est un générateur"],
["La loi d'Ohm pour un conducteur ohmique :","U = R I","U = R / I","U = E − r I","U = I / R"],
["Une diode idéale en sens direct se comporte comme :","un interrupteur fermé","un interrupteur ouvert","un générateur","un résistor infini"],
["La tension de seuil d'une diode au silicium est environ :","0,6 V","6 V","0 V","60 V"],
["Une diode Zener utilisée en sens inverse :","maintient une tension constante U_Z","conduit dès 0 V","ne conduit jamais","multiplie la tension"],
["La résistance d'un fil est :","R = ρ ℓ / S","R = ρ S / ℓ","R = ℓ / (ρ S)","R = ρ ℓ S"],
["Si la longueur d'un fil double, sa résistance :","double","diminue de moitié","ne change pas","quadruple"],
["Si la section d'un fil double, sa résistance :","est divisée par 2","double","ne change pas","quadruple"],
["Associer des résistors en série :","augmente la résistance équivalente","diminue la résistance équivalente","ne change rien","annule la résistance"],
["La caractéristique d'un conducteur ohmique est :","une droite passant par l'origine","une courbe à seuil","une droite horizontale","une hyperbole"],
["Un rhéostat permet de :","faire varier la résistance","mesurer l'intensité","produire du courant","stocker des charges"],
["La puissance dissipée par effet Joule dans R est :","P = R I²","P = R / I","P = R I","P = I / R²"]
],[
()=>{const R=ri(10,1000,10),I=ri(0.01,0.5,0.01);return N(`U aux bornes d'un conducteur ohmique de ${R} Ω traversé par ${fx(I)} A :`,R*I,"V",[R/I,I/R,R*I*I])},
()=>{const a=ri(10,500,10),b=ri(10,500,10);return N(`Résistance équivalente de ${a} Ω et ${b} Ω en dérivation :`,a*b/(a+b),"Ω",[a+b,(a+b)/2,a*b])},
()=>{const a=ri(10,500,10),b=ri(10,500,10),c=ri(10,500,10);return N(`Résistance équivalente de ${a} Ω, ${b} Ω et ${c} Ω en série :`,a+b+c,"Ω",[a*b*c/(a*b+b*c+a*c),(a+b+c)/3,a+b])},
()=>{const r=pick([1.7e-8,2.8e-8,1.0e-6]),l=ri(1,100),s=ri(0.5,4,0.5);return N(`Fil de résistivité ${fx(r)} Ω·m, de longueur ${l} m et de section ${fx(s)} mm². Résistance :`,r*l/(s*1e-6),"Ω",[r*l*s,r*s*1e-6/l,r*l/s])},
()=>{const U=pick([6,9,12]),Us=pick([0.6,0.7]),R=ri(50,500,10);return N(`Une diode (seuil ${fx(Us)} V) en sens direct est en série avec ${R} Ω sur ${U} V. Intensité :`,(U-Us)/R,"A",[U/R,(U+Us)/R,Us/R])},
()=>{const U=pick([9,12,15]),Uz=pick([5.1,5.6,6.2,4.7]),R=ri(100,1000,50);return N(`Une Zener (U_Z = ${fx(Uz)} V) en inverse est en série avec ${R} Ω sur ${U} V. Intensité :`,(U-Uz)/R,"A",[U/R,Uz/R,(U+Uz)/R])},
()=>{const R=ri(5,200,5),I=ri(0.1,3,0.1);return N(`Puissance dissipée dans ${R} Ω traversé par ${fx(I)} A :`,R*I*I,"W",[R*I,R/I,R*I*I/2])},
()=>{const R1=ri(10,200,10),R2=ri(10,200,10),U=pick([6,12,24]);return N(`Diviseur de tension : ${R1} Ω et ${R2} Ω en série sur ${U} V. Tension aux bornes de ${R2} Ω :`,U*R2/(R1+R2),"V",[U*R1/(R1+R2),U,U*R2/R1])}
]),
// 12 Générateurs et récepteurs actifs
chap([
["Le point de fonctionnement d'un circuit est :", "l'intersection des caractéristiques du générateur et du récepteur", "le milieu du circuit", "le point où I = 0", "la borne + du générateur"],
["La tension aux bornes d'un générateur s'écrit :","U = E − r I","U = E + r I","U = r I","U = E / I"],
["La tension aux bornes d'un récepteur actif s'écrit :","U = E' + r' I","U = E' − r' I","U = r' / I","U = E' / I"],
["E est appelée :","force électromotrice (f.é.m.)","force contre-électromotrice","résistance interne","puissance"],
["Un générateur en circuit ouvert (I = 0) a une tension :","égale à E","nulle","égale à r","infinie"],
["L'intensité de court-circuit d'un générateur est :","I_cc = E / r","I_cc = E × r","I_cc = r / E","I_cc = 0"],
["La puissance électrique fournie par un générateur au circuit est :","P = U I","P = E / I","P = r I","P = U / I"],
["Un moteur électrique est :","un récepteur actif","un générateur","un dipôle passif uniquement","une diode"],
["Le rendement d'un générateur est :","U / E","E / U","r / E","I / E"],
["La loi de Pouillet donne :","I = (E − E') / (r + r' + R)","I = E × R","I = (E + E') × R","I = R / E"],
["Associer deux piles identiques en série :","double la f.é.m.","divise la f.é.m.","ne change rien","annule le courant"],
["La puissance perdue par effet Joule dans le générateur est :","r I²","E I","U I","E / r"],
["La caractéristique U = f(I) d'un générateur est :","une droite décroissante","une droite croissante passant par 0","horizontale toujours","une parabole"]
],[
()=>{const E=pick([4.5,6,9,12]),r=ri(0.5,5,0.5),I=ri(0.1,Math.min(1,Math.floor(10*0.7*E/r)/10),0.1);return N(`Générateur (E = ${fx(E)} V, r = ${fx(r)} Ω) débitant ${fx(I)} A. Tension à ses bornes :`,E-r*I,"V",[E+r*I,E,r*I])},
()=>{const E=pick([4.5,6,9,12]),r=ri(0.5,5,0.5);return N(`Intensité de court-circuit d'un générateur (E = ${fx(E)} V, r = ${fx(r)} Ω) :`,E/r,"A",[E*r,r/E,E])},
()=>{const E=pick([6,9,12,24]),r=ri(0.5,3,0.5),R=ri(2,50);return N(`Générateur (E = ${E} V, r = ${fx(r)} Ω) branché sur un résistor de ${R} Ω. Intensité :`,E/(r+R),"A",[E/R,E/r,E*(r+R)])},
()=>{const E=pick([12,24]),r=ri(0.5,2,0.5),Ep=ri(2,E-4),rp=ri(0.5,3,0.5),R=ri(2,20);return N(`Pile (${E} V ; ${fx(r)} Ω) + moteur (E' = ${Ep} V ; r' = ${fx(rp)} Ω) + résistor ${R} Ω en série. Intensité (loi de Pouillet) :`,(E-Ep)/(r+rp+R),"A",[(E+Ep)/(r+rp+R),E/(r+rp+R),(E-Ep)/R])},
()=>{const Ep=ri(2,20),rp=ri(0.5,5,0.5),I=ri(0.1,2,0.1);return N(`Moteur (E' = ${Ep} V, r' = ${fx(rp)} Ω) traversé par ${fx(I)} A. Tension à ses bornes :`,Ep+rp*I,"V",[Ep-rp*I,Ep,rp*I])},
()=>{const E=pick([6,9,12]),r=ri(0.5,3,0.5),I=ri(0.1,1.5,0.1);return N(`Rendement d'un générateur (E = ${E} V, r = ${fx(r)} Ω) débitant ${fx(I)} A :`,100*(E-r*I)/E,"%",[100*r*I/E,100*E/(E-r*I),100-r*I])},
()=>{const n=ri(2,6),E=pick([1.5,4.5,9]),r=ri(0.5,2,0.5);return N(`${n} piles identiques (E = ${fx(E)} V, r = ${fx(r)} Ω) en série. Force électromotrice totale :`,n*E,"V",[E,n*E/2,E+n])},
()=>{const E=pick([6,9,12]),r=ri(0.5,3,0.5),I=ri(0.1,2,0.1);return N(`Générateur (E = ${E} V, r = ${fx(r)} Ω) débitant ${fx(I)} A. Puissance perdue par effet Joule à l'intérieur :`,r*I*I,"W",[E*I,r*I,(E-r*I)*I])}
]),
// 13 Lentilles minces
chap([
["Le microscope est formé de :", "deux lentilles convergentes (objectif et oculaire)", "deux lentilles divergentes", "deux miroirs plans", "un prisme et une lentille divergente"],
["La lunette astronomique est afocale lorsque :", "F'₁ et F₂ sont confondus", "O₁ et O₂ sont confondus", "F'₁ est à l'infini", "l'oculaire est enlevé"],
["On corrige la myopie avec :", "une lentille divergente", "une lentille convergente", "un miroir plan", "un prisme"],
["On corrige l'hypermétropie et la presbytie avec :", "une lentille convergente", "une lentille divergente", "un miroir plan", "un prisme"],
["Une lentille convergente est :","à bords minces","à bords épais","plane","opaque"],
["Les rayons parallèles à l'axe émergent d'une lentille convergente en passant par :","le foyer image F'","le foyer objet F","le centre optique O seulement","l'infini"],
["Un rayon passant par le centre optique O :","n'est pas dévié","est dévié vers F'","est réfléchi","est absorbé"],
["La vergence d'une lentille s'écrit :","C = 1 / f'","C = f'","C = 2 f'","C = f' / 2"],
["L'unité de la vergence est :","la dioptrie (δ)","le mètre","le watt","le lux"],
["Une lentille convergente a une vergence :","positive","négative","nulle","infinie"],
["Un objet placé entre F et O d'une lentille convergente donne :","une image virtuelle droite (loupe)","une image réelle renversée","aucune image","une image réelle droite"],
["La relation de conjugaison s'écrit :","1 / OA' − 1 / OA = 1 / f'","1 / OA' + 1 / OA = 1 / f'","OA' − OA = f'","OA × OA' = f'"],
["Le grandissement γ s'écrit :","γ = A'B' / AB = OA' / OA","γ = AB / A'B'","γ = OA / OA'","γ = f' / OA"],
["Un objet très éloigné donne une image située :","dans le plan focal image","au centre optique","à l'infini","sur l'objet"],
["L'œil se comporte comme :","une lentille convergente formant une image sur la rétine","une lentille divergente","un miroir","une source"],
["Une image réelle peut être :","recueillie sur un écran","seulement vue dans la lentille","jamais observée","toujours droite"]
],[
()=>{const f=ri(2,100,1);return N(`Vergence d'une lentille de distance focale ${f} cm :`,100/f,"δ",[f/100,f,1/f])},
()=>{const C=ri(1,50);return N(`Distance focale d'une lentille de vergence ${C} δ :`,100/C,"cm",[C,C/100,1/C])},
()=>{const f=ri(5,30),d=f+ri(2,60);const x=d*f/(d-f);return N(`Objet réel à ${d} cm devant une lentille convergente de ${f} cm de focale. Distance lentille – image :`,x,"cm",[d*f/(d+f),d-f,d+f])},
()=>{const f=ri(5,30),d=f+ri(2,60);const x=d*f/(d-f);return N(`Objet réel à ${d} cm devant une lentille de ${f} cm de focale. Grandissement (valeur absolue) :`,x/d,"",[d/x,f/d,x/f])},
()=>{const f=ri(5,30),d=f+ri(2,60),h=ri(1,10);const x=d*f/(d-f);return N(`Objet de ${h} cm à ${d} cm d'une lentille de ${f} cm de focale. Taille de l'image :`,h*x/d,"cm",[h*d/x,h,h*f/d])},
()=>{const c1=ri(1,20),c2=ri(1,20);return N(`Deux lentilles accolées de vergences ${c1} δ et ${c2} δ. Vergence de l'ensemble :`,c1+c2,"δ",[c1*c2/(c1+c2),Math.abs(c1-c2),c1*c2])},
()=>{const f=ri(2,10);return N(`Grossissement commercial d'une loupe de focale ${f} cm (G = 25 cm / f) :`,25/f,"",[f/25,25*f,25-f])}
])
];
