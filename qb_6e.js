const DR = Math.PI / 180;
Q["6e"] = [
// 1 Ressources organiques naturelles
chap([
["Le pétrole brut est :","un mélange d'hydrocarbures","un corps pur","un alcool","un métal"],
["On sépare les constituants du pétrole par :","distillation fractionnée","filtration","décantation seule","électrolyse"],
["Le principal constituant du gaz naturel est :","le méthane","le butane","l'éthanol","le benzène"],
["Un hydrocarbure contient uniquement :","du carbone et de l'hydrogène","du carbone et de l'oxygène","de l'hydrogène et de l'azote","du carbone seulement"],
["Le craquage permet de :","casser de longues chaînes en chaînes plus courtes","allonger les chaînes","purifier l'eau","produire des métaux"],
["La combustion complète d'un hydrocarbure donne :","CO₂ et H₂O","CO et H₂","C et H₂O","CH₄ et O₂"],
["Lors de la distillation fractionnée, les fractions légères sortent :","en haut de la colonne","en bas de la colonne","au milieu seulement","jamais"],
["Le charbon est principalement formé de :","carbone","hydrogène","oxygène","azote"],
["Le reformage catalytique sert à :","améliorer l'indice d'octane des essences","produire du charbon","produire de l'eau","distiller l'air"],
["Le gaz de pétrole liquéfié (GPL) contient surtout :","propane et butane","méthane seul","éthanol","benzène"],
["La pétrochimie transforme les produits pétroliers en :","matières plastiques, solvants, engrais…","eau potable","métaux","sel"],
["L'analyse élémentaire sert à déterminer :","la composition centésimale d'un composé","sa couleur","sa température","son volume"]
],[
()=>{const n=ri(1,10);const M=14*n+2;return N(`Pourcentage massique de carbone dans l'alcane C${n>1?"<sub>"+n+"</sub>":""}H<sub>${2*n+2}</sub> (C = 12 ; H = 1) :`,1200*n/M,"%",[100*(2*n+2)/M,100*n/(3*n+2),1200*n/(14*n)])},
()=>{const n=ri(1,8),m=ri(1,100);return N(`Combustion complète de ${m} g de C${n>1?"<sub>"+n+"</sub>":""}H<sub>${2*n+2}</sub> (C = 12 ; H = 1). Quantité de CO₂ formée :`,n*m/(14*n+2),"mol",[m/(14*n+2),n*m/12,(n+1)*m/(14*n+2)])},
()=>{const n=ri(1,8),q=ri(0.1,5,0.1);return N(`Combustion complète de ${fx(q)} mol de C${n>1?"<sub>"+n+"</sub>":""}H<sub>${2*n+2}</sub>. Quantité d'eau formée :`,(n+1)*q,"mol",[n*q,(2*n+2)*q,q])},
()=>{const n=ri(1,8),q=ri(0.1,5,0.1);return N(`Combustion complète de ${fx(q)} mol de C${n>1?"<sub>"+n+"</sub>":""}H<sub>${2*n+2}</sub>. Quantité de O₂ consommée :`,(3*n+1)/2*q,"mol",[(3*n+1)*q,n*q,(n+1)*q])},
()=>{const pc=ri(75,92,0.5),M=ri(30,120,2);return N(`Un hydrocarbure contient ${fx(pc)} % de carbone en masse ; sa masse molaire est ${M} g/mol. Masse de carbone dans une mole :`,pc*M/100,"g",[pc,M-pc*M/100,pc*M/1200])},
()=>{const x=ri(1,8),y=2*x+pick([2,0,-2]);if(y<2)return N("Masse molaire de C₂H₆ :",30,"g/mol",[26,28,32]);const M=12*x+y;return N(`Un hydrocarbure CₓHᵧ a ${fx(100*12*x/M,3)} % de carbone et une masse molaire de ${M} g/mol. Nombre x d'atomes de carbone :`,x,"",[x+1,y,M/12])}
]),
// 2 Alcanes
chap([
["La formule générale des cycloalcanes (un seul cycle) est :", "CₙH₂ₙ", "CₙH₂ₙ₊₂", "CₙH₂ₙ₋₂", "CₙHₙ"],
["La formule générale des alcanes est :","CₙH₂ₙ₊₂","CₙH₂ₙ","CₙH₂ₙ₋₂","CₙHₙ"],
["Dans un alcane, les liaisons entre carbones sont :","simples","doubles","triples","ioniques"],
["L'alcane à 3 atomes de carbone est :","le propane","le butane","l'éthane","le méthane"],
["L'alcane à 5 atomes de carbone est :","le pentane","l'hexane","le butane","le propane"],
["La réaction caractéristique des alcanes avec le dichlore à la lumière est :","une substitution","une addition","une polymérisation","une hydratation"],
["Le 2-méthylpropane et le butane sont :","des isomères","le même composé","des alcènes","des alcools"],
["Les alcanes sont des hydrocarbures :","saturés","insaturés","aromatiques","oxygénés"],
["Le groupe –CH₃ s'appelle :","méthyle","éthyle","propyle","méthane"],
["La combustion complète du méthane s'écrit :","CH₄ + 2 O₂ → CO₂ + 2 H₂O","CH₄ + O₂ → CO₂ + H₂","CH₄ → C + 2 H₂","CH₄ + O₂ → CH₃OH"],
["Le nom de CH₃–CH(CH₃)–CH₂–CH₃ est :","2-méthylbutane","3-méthylbutane","pentane","2-éthylpropane"],
["Le nom de CH₃–C(CH₃)₂–CH₃ est :","2,2-diméthylpropane","pentane","2-méthylbutane","diméthylpropane"],
["Le nom de CH₃–CH(CH₃)–CH(CH₃)–CH₃ est :","2,3-diméthylbutane","2,2-diméthylbutane","hexane","1,2-diméthylbutane"],
["Le nom de CH₃–CH₂–CH(C₂H₅)–CH₂–CH₃ est :","3-éthylpentane","2-éthylbutane","3-propylbutane","heptane"],
["Le nom « 2-éthylpropane » est faux ; le nom correct est :","2-méthylbutane","pentane","2-éthylbutane","butane"],
["Le nom de CH₃–CH₂–CH(CH₃)–CH(CH₃)–CH₂–CH₂–CH₃ est :","3,4-diméthylheptane","4,5-diméthylheptane","3-méthyl-4-méthylheptane","nonane"],
["Pour nommer un alcane ramifié, on choisit d'abord :","la chaîne carbonée la plus longue","la chaîne la plus courte","le groupe le plus lourd","le premier carbone à gauche"],
["La numérotation de la chaîne principale doit donner aux ramifications :","les indices les plus petits","les indices les plus grands","toujours l'indice 1","des indices pairs"],
["Le groupe –C₂H₅ s'appelle :","éthyle","méthyle","éthane","propyle"],
["Le nombre d'isomères de formule brute C₅H₁₂ est :","3","2","4","5"],
["Le pentane, le 2-méthylbutane et le 2,2-diméthylpropane ont pour formule brute :","C₅H₁₂","C₅H₁₀","C₄H₁₀","C₆H₁₄"],
["Équation de la combustion complète du propane :","C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O","C₃H₈ + 3 O₂ → 3 CO₂ + 4 H₂","C₃H₈ + 4 O₂ → 3 CO + 4 H₂O","C₃H₈ + 5 O₂ → 3 C + 4 H₂O"],
["Équation de la combustion complète du butane :","2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O","C₄H₁₀ + 13 O₂ → 4 CO₂ + 5 H₂O","2 C₄H₁₀ + 9 O₂ → 8 CO + 10 H₂O","C₄H₁₀ + 4 O₂ → 4 CO₂ + 5 H₂"],
["La combustion complète d'un alcane CₙH₂ₙ₊₂ consomme, par mole d'alcane :","½(3n+1) mol de O₂","n mol de O₂","(n+1) mol de O₂","2n mol de O₂"],
["Combustion incomplète du méthane (manque de dioxygène) :","CH₄ + O₂ → C + 2 H₂O","CH₄ + 2 O₂ → CO₂ + 2 H₂O","CH₄ → C + 2 H₂","CH₄ + Cl₂ → CH₃Cl + HCl"],
["Une flamme jaune et un dépôt noir sur une soucoupe indiquent :","une combustion incomplète","une combustion complète","une substitution","une addition"],
["Lors de la combustion d'un alcane, le gaz qui trouble l'eau de chaux est :","le dioxyde de carbone","la vapeur d'eau","le dioxygène","le monoxyde de carbone"],
["La combustion incomplète d'un alcane est dangereuse car elle peut produire :","du monoxyde de carbone, gaz toxique","du dioxygène","de l'azote","du dihydrogène seulement"],
["Le produit de la monochloration du méthane est :","le chlorométhane CH₃Cl","le dichlorométhane","le tétrachlorométhane","le chloroforme"],
["Le trichlorométhane CHCl₃ s'appelle aussi :","chloroforme","tétrachlorure de carbone","chlorure de méthyle","dichlore"],
["Lors de la chloration du méthane, chaque substitution libère :","une molécule de HCl","une molécule de H₂","une molécule de Cl₂","de l'eau"]
],[
()=>{const n=ri(1,20);return N(`Nombre d'atomes d'hydrogène de l'alcane à ${n} atomes de carbone :`,2*n+2,"",[2*n,2*n-2,n+2])},
()=>{const n=ri(1,15);return N(`Masse molaire de l'alcane à ${n} atome(s) de carbone (C = 12 ; H = 1) :`,14*n+2,"g/mol",[14*n,12*n,14*n-2])},
()=>{const n=ri(1,15);return N(`Un alcane a pour masse molaire ${14*n+2} g/mol. Nombre d'atomes de carbone :`,n,"",[n+1,n-1,2*n+2])},
()=>{const n=ri(1,10),V=ri(1,50);return N(`Volume de dioxygène (même conditions) nécessaire pour brûler complètement ${V} L de l'alcane à ${n} carbone(s) :`,(3*n+1)/2*V,"L",[n*V,(n+1)*V,(3*n+1)*V])},
()=>{const n=ri(1,10),V=ri(1,50);return N(`Volume de CO₂ (mêmes conditions) formé par la combustion complète de ${V} L de l'alcane à ${n} carbone(s) :`,n*V,"L",[(n+1)*V,V,(3*n+1)/2*V])},
()=>{const n=ri(1,8),m=ri(1,100);return N(`Quantité de matière dans ${m} g de l'alcane à ${n} carbone(s) :`,m/(14*n+2),"mol",[m/(12*n),m*(14*n+2),m/(14*n)])},
()=>{const n=ri(1,6);return N(`Monochloration de l'alcane à ${n} carbone(s) : masse molaire du dérivé CₙH₂ₙ₊₁Cl (Cl = 35,5) :`,14*n+1+35.5,"g/mol",[14*n+2+35.5,14*n+35.5,14*n+2])},
()=>{const n=ri(1,12);return N(`Nombre total de liaisons covalentes dans l'alcane à ${n} carbone(s) :`,3*n+1,"",[4*n,2*n+2,3*n])},
()=>{const n=ri(1,8);return N(`Combustion complète de l'alcane à ${n} carbone(s) : nombre de moles de O₂ consommées par mole d'alcane :`,(3*n+1)/2,"mol",[n,n+1,3*n+1])},
()=>{const n=ri(1,8),m=ri(1,10)*(14*n+2)/10;return N(`Masse d'eau formée par la combustion complète de ${fx(m)} g de l'alcane à ${n} carbone(s) (C = 12 ; H = 1 ; O = 16) :`,m/(14*n+2)*(n+1)*18,"g",[m/(14*n+2)*n*18,m/(14*n+2)*(n+1)*44,m/(14*n+2)*18])},
()=>{const n=ri(1,8);return N(`Pourcentage massique de carbone dans l'alcane à ${n} carbone(s) :`,1200*n/(14*n+2),"%",[100*(2*n+2)/(14*n+2),100*n/(3*n+2),1200/(14*n+2)])}

]),
// 3 Alcènes et alcynes
chap([
["La formule générale des alcènes est :","CₙH₂ₙ","CₙH₂ₙ₊₂","CₙH₂ₙ₋₂","CₙHₙ"],
["La formule générale des alcynes est :","CₙH₂ₙ₋₂","CₙH₂ₙ","CₙH₂ₙ₊₂","CₙH₂ₙ₊₁"],
["Un alcène possède :","une double liaison C=C","une triple liaison","uniquement des liaisons simples","un cycle benzénique"],
["La réaction caractéristique des alcènes est :","l'addition","la substitution seulement","la combustion lente","la saponification"],
["L'éthylène (éthène) a pour formule :","C₂H₄","C₂H₆","C₂H₂","CH₄"],
["L'acétylène (éthyne) a pour formule :","C₂H₂","C₂H₄","C₂H₆","C₃H₄"],
["L'eau de brome se décolore en présence :","d'un alcène","d'un alcane","de l'eau","du méthane"],
["La polymérisation de l'éthylène donne :","le polyéthylène","le PVC","le nylon","le benzène"],
["L'hydratation d'un alcène donne :","un alcool","un alcane","un aldéhyde","un acide"],
["L'isomérie Z/E concerne :","certains alcènes","tous les alcanes","les alcynes seulement","le benzène"],
["L'hydrogénation complète d'un alcyne donne :","un alcane","un alcène seulement","un alcool","un acide"],
["Un hydrocarbure qui décolore l'eau de brome est :","insaturé","saturé","aromatique toujours","inerte"]
],[
()=>{const n=ri(2,15);return N(`Masse molaire de l'alcène à ${n} atomes de carbone (C = 12 ; H = 1) :`,14*n,"g/mol",[14*n+2,14*n-2,12*n])},
()=>{const n=ri(2,15);return N(`Masse molaire de l'alcyne à ${n} atomes de carbone (C = 12 ; H = 1) :`,14*n-2,"g/mol",[14*n,14*n+2,12*n])},
()=>{const n=ri(2,12);return N(`Un alcène a une masse molaire de ${14*n} g/mol. Nombre d'atomes de carbone :`,n,"",[n+1,n-1,2*n])},
()=>{const n=ri(2,8),m=ri(1,100);return N(`Masse de dibrome (M = 160 g/mol) qui s'additionne sur ${m} g de l'alcène à ${n} carbones :`,m/(14*n)*160,"g",[m*160,m/(14*n),m/(14*n)*80])},
()=>{const n=ri(2,8),m=ri(1,100);return N(`Masse de dihydrogène (M = 2 g/mol) nécessaire pour hydrogéner complètement ${m} g de l'alcyne à ${n} carbones :`,2*2*m/(14*n-2),"g",[2*m/(14*n-2),m/(14*n),4*m/(14*n)])},
()=>{const k=ri(100,20000,100);return N(`Un polyéthylène (–CH₂–CH₂–)ₙ a une masse molaire de ${fx(k*28)} g/mol. Indice de polymérisation n :`,k,"",[k*2,k/2,k*28])},
()=>{const m=ri(10,1000,10);return N(`Polymérisation de ${m} g d'éthylène (rendement total). Masse de polyéthylène obtenue :`,m,"g",[m/28,28*m,m/2])},
()=>{const n=ri(2,8),V=ri(1,50);return N(`Volume de dihydrogène (mêmes conditions) pour hydrogéner complètement ${V} L de l'alcène à ${n} carbones :`,V,"L",[2*V,V/2,n*V])}
]),
// 4 Composés aromatiques
chap([
["Le mélange sulfonitrique utilisé pour la nitration du benzène contient :", "HNO₃ et H₂SO₄ concentrés", "HCl et H₂SO₄ concentrés", "HNO₃ et NaOH", "Cl₂ et FeCl₃"],
["La combustion complète du benzène s'écrit :", "2 C₆H₆ + 15 O₂ → 12 CO₂ + 6 H₂O", "C₆H₆ + 6 O₂ → 6 CO₂ + 6 H₂O", "C₆H₆ + 3 O₂ → 6 C + 3 H₂O", "2 C₆H₆ + 9 O₂ → 12 CO₂ + 6 H₂O"],
["Dans le para-dinitrobenzène, les deux groupes –NO₂ sont en positions :", "1,4", "1,2", "1,3", "1,5"],
["Le nombre d'isomères du dinitrobenzène C₆H₄(NO₂)₂ est :", "3", "2", "4", "6"],
["La formule du benzène est :","C₆H₆","C₆H₁₂","C₆H₁₄","C₆H₁₀"],
["La réaction la plus fréquente du benzène est :","la substitution","l'addition rapide","la polymérisation","l'hydratation"],
["Le toluène est :","le méthylbenzène","l'éthylbenzène","le chlorobenzène","le nitrobenzène"],
["La nitration du benzène donne :","le nitrobenzène","le chlorobenzène","le cyclohexane","l'éthanol"],
["L'hydrogénation totale du benzène donne :","le cyclohexane","l'hexane","l'hexène","le toluène"],
["Le benzène est :","toxique (cancérogène)","sans danger","un aliment","un métal"],
["Le chlorobenzène s'obtient par :","substitution du benzène par Cl₂ (catalyseur FeCl₃)","addition d'eau","combustion","polymérisation"],
["Les composés aromatiques contiennent :","au moins un cycle benzénique","une triple liaison","uniquement des liaisons simples","de l'oxygène obligatoirement"],
["L'addition de Cl₂ sur le benzène à la lumière donne :","l'hexachlorocyclohexane C₆H₆Cl₆","le chlorobenzène","le toluène","le phénol"],

],[
()=>{const m=ri(1,200);return N(`Quantité de matière dans ${m} g de benzène (C = 12 ; H = 1) :`,m/78,"mol",[m*78,m/72,m/84])},
()=>{const m=ri(1,200),r=ri(50,100,5);return N(`On nitre ${m} g de benzène (M = 78) avec un rendement de ${r} %. Masse de nitrobenzène obtenue (M = 123 g/mol) :`,m/78*123*r/100,"g",[m/78*123,m*r/100,m/123*78*r/100])},
()=>{const m=ri(1,200);return N(`Hydrogénation totale de ${m} g de benzène (M = 78). Masse de cyclohexane obtenue (M = 84 g/mol) :`,m/78*84,"g",[m,m/84*78,m*84])},
()=>{const m=ri(1,100);return N(`Masse de dihydrogène nécessaire pour hydrogéner totalement ${m} g de benzène (M = 78 ; M(H₂) = 2) :`,3*2*m/78,"g",[2*m/78,m/78,6*m])},
()=>{return N(`Pourcentage massique de carbone dans le benzène (C = 12 ; H = 1) :`,7200/78,"%",[600/78,100/6,50])},
()=>{const n=ri(1,6);return N(`Masse molaire du composé C₆${6-n>1?"H<sub>"+(6-n)+"</sub>":6-n===1?"H":""}Cl${n>1?"<sub>"+n+"</sub>":""} obtenu par ${n} substitution(s) de H par Cl sur le benzène (Cl = 35,5) :`,78-n+35.5*n,"g/mol",[78+35.5*n,78-n,78+34.5])},
()=>{const m=ri(1,200);return N(`Quantité de matière dans ${m} g de toluène C₇H₈ (C = 12 ; H = 1) :`,m/92,"mol",[m*92,m/78,m/106])}
]),
// 5 Fonctions oxygénées, amines, isomérie
chap([
["Un atome de carbone asymétrique est lié à :", "quatre atomes ou groupes tous différents", "deux groupes identiques", "trois groupes seulement", "quatre atomes d'hydrogène"],
["Deux énantiomères sont deux molécules :", "images l'une de l'autre dans un miroir et non superposables", "identiques et superposables", "de formules brutes différentes", "qui diffèrent par la position d'une double liaison"],
["Le groupe caractéristique d'un alcool est :","–OH","–CHO","–COOH","–NH₂"],
["Le groupe caractéristique d'un aldéhyde est :","–CHO","–OH","–COOH","–CO–"],
["Le groupe caractéristique d'un acide carboxylique est :","–COOH","–CHO","–OH","–COO–"],
["Une cétone possède le groupe :","carbonyle C=O lié à deux carbones","–COOH","–OH","–NH₂"],
["Un ester possède le groupe :","–COO–","–COOH","–CHO","–NH₂"],
["Une amine contient :","un atome d'azote lié à des carbones","un groupe –COOH","un groupe C=O","un atome de chlore"],
["Des isomères ont :","la même formule brute et des formules développées différentes","la même formule développée","des masses molaires différentes","le même nom"],
["L'éthanol a pour formule :","CH₃–CH₂–OH","CH₃–CHO","CH₃–COOH","CH₃–O–CH₃"],
["L'acide éthanoïque a pour formule :","CH₃–COOH","CH₃–CH₂–OH","CH₃–CHO","HCOOH"],
["Le propan-2-ol est un alcool :","secondaire","primaire","tertiaire","quaternaire"],
["L'éthanal est :","un aldéhyde","une cétone","un acide","un alcool"],
["La propanone est :","une cétone","un aldéhyde","un ester","un alcool"],
["CH₃–O–CH₃ (méthoxyméthane) est un isomère de :","l'éthanol","l'éthanal","l'acide éthanoïque","le méthanol"],
["La formule générale des alcools saturés est :","CₙH₂ₙ₊₁OH","CₙH₂ₙO₂","CₙH₂ₙO","CₙH₂ₙ₊₂"]
],[
()=>{const n=ri(1,10);return N(`Masse molaire de l'alcool saturé CₙH₂ₙ₊₁OH pour n = ${n} (C = 12 ; H = 1 ; O = 16) :`,14*n+18,"g/mol",[14*n+16,14*n+2,14*n+32])},
()=>{const n=ri(1,10);return N(`Masse molaire de l'acide carboxylique saturé CₙH₂ₙO₂ pour n = ${n} (C = 12 ; H = 1 ; O = 16) :`,14*n+32,"g/mol",[14*n+16,14*n+18,14*n+30])},
()=>{const n=ri(1,10);return N(`Masse molaire de l'aldéhyde saturé CₙH₂ₙO pour n = ${n} :`,14*n+16,"g/mol",[14*n+18,14*n+32,14*n])},
()=>{const n=ri(1,8);return N(`Pourcentage massique d'oxygène dans l'alcool CₙH₂ₙ₊₁OH avec n = ${n} :`,1600/(14*n+18),"%",[1600/(14*n+16),1600/(14*n+32),3200/(14*n+18)])},
()=>{const n=ri(1,8);return N(`Un alcool saturé a pour masse molaire ${14*n+18} g/mol. Nombre d'atomes de carbone :`,n,"",[n+1,n-1,2*n])},
()=>{const n=ri(1,8);return N(`Un acide carboxylique saturé a pour masse molaire ${14*n+32} g/mol. Nombre d'atomes de carbone :`,n,"",[n+1,n-1,n+2])},
()=>{const n=ri(1,8);return N(`Pourcentage massique d'oxygène dans l'acide CₙH₂ₙO₂ avec n = ${n} :`,3200/(14*n+32),"%",[1600/(14*n+32),3200/(14*n+18),3200/(14*n)])},
()=>{const n=ri(1,8),m=ri(1,200);return N(`Quantité de matière dans ${m} g de l'alcool saturé à ${n} atome(s) de carbone (C = 12 ; H = 1 ; O = 16) :`,m/(14*n+18),"mol",[m*(14*n+18),m/(14*n+16),m/(14*n+32)])},
()=>{const n=ri(1,8),m=ri(1,200);return N(`Quantité de matière dans ${m} g de l'acide carboxylique saturé à ${n} atome(s) de carbone :`,m/(14*n+32),"mol",[m/(14*n+18),m*(14*n+32),m/(14*n+16)])},
()=>{const n=ri(1,8),q=ri(0.01,3,0.01);return N(`Masse de ${fx(q)} mol de l'aldéhyde saturé à ${n} atome(s) de carbone :`,q*(14*n+16),"g",[q/(14*n+16),q*(14*n+18),q*14*n])},
()=>{const n=ri(2,8),p=+(1600/(14*n+18)).toFixed(1);return N(`Un alcool saturé contient ${fx(p)} % d'oxygène en masse. Sa masse molaire (M = 16 × 100 / %O) :`,1600/p,"g/mol",[100*p/16,p*16,1600/p+14])},
()=>{const n=ri(1,6);return N(`Masse molaire de l'amine primaire saturée CₙH₂ₙ₊₁NH₂ pour n = ${n} (N = 14) :`,14*n+17,"g/mol",[14*n+16,14*n+18,14*n+14])}
]),
// 6 Oxydoréduction
chap([
["Dans le dosage des ions Fe²⁺ par MnO₄⁻ (en milieu acide), l'équivalence se repère par :", "la persistance de la couleur violette (rose pâle)", "l'apparition d'un précipité bleu", "le dégagement d'un gaz", "un changement de température"],
["À l'équivalence du dosage de Fe²⁺ par MnO₄⁻ :", "n(Fe²⁺) = 5 n(MnO₄⁻)", "n(Fe²⁺) = n(MnO₄⁻)", "n(MnO₄⁻) = 5 n(Fe²⁺)", "n(Fe²⁺) = 2 n(MnO₄⁻)"],
["Un oxydant est une espèce capable de :","capter des électrons","céder des électrons","céder des protons","capter des protons"],
["Un réducteur est une espèce capable de :","céder des électrons","capter des électrons","capter des protons","céder des neutrons"],
["Une oxydation est :","une perte d'électrons","un gain d'électrons","un gain de protons","une perte de neutrons"],
["Une réduction est :","un gain d'électrons","une perte d'électrons","une perte d'oxygène toujours","un gain de neutrons"],
["Dans le couple Cu²⁺/Cu, l'oxydant est :","Cu²⁺","Cu","les électrons","l'eau"],
["La demi-équation du couple Zn²⁺/Zn s'écrit :","Zn²⁺ + 2 e⁻ ⇄ Zn","Zn²⁺ ⇄ Zn + 2 e⁻","Zn + 2 e⁻ ⇄ Zn²⁺","Zn²⁺ + e⁻ ⇄ Zn"],
["On plonge une lame de zinc dans une solution de sulfate de cuivre : il se dépose :","du cuivre","du zinc","du fer","rien"],
["Dans une réaction d'oxydoréduction, il y a transfert :","d'électrons du réducteur vers l'oxydant","de protons","d'électrons de l'oxydant vers le réducteur","de neutrons"],
["Le nombre d'oxydation de l'oxygène dans la plupart des composés est :","−II","+II","0","−I"],
["Le nombre d'oxydation d'un corps simple (Cu, O₂, Fe) est :","0","+I","−I","+II"],
["Le nombre d'oxydation de l'hydrogène dans la plupart des composés est :","+I","−I","0","+II"],
["Quand le nombre d'oxydation d'un élément augmente, il subit :","une oxydation","une réduction","une neutralisation","aucune transformation"],
["Dans la classification électrochimique, le métal le plus réducteur est placé :","en bas (potentiel le plus faible)","en haut","au milieu","n'importe où"]
],[
()=>{const sp=pick([["SO₄²⁻","S",6],["NO₃⁻","N",5],["MnO₄⁻","Mn",7],["Cr₂O₇²⁻","Cr",6],["H₂SO₄","S",6],["SO₂","S",4],["NO₂","N",4],["CO₂","C",4],["Fe₂O₃","Fe",3],["NH₃","N",-3],["H₂O₂","O",-1],["CH₄","C",-4],["ClO⁻","Cl",1],["NO","N",2]]);const r=x=>["−IV","−III","−II","−I","0","+I","+II","+III","+IV","+V","+VI","+VII"][x+4];return T(`Nombre d'oxydation de ${sp[1]} dans ${sp[0]} :`,r(sp[2]),[r(Math.max(-4,Math.min(7,sp[2]+1))),r(Math.max(-4,Math.min(7,sp[2]-2))),r(Math.max(-4,Math.min(7,-sp[2])))].concat([r(0),r(2),r(-2)]))},
()=>{const m=ri(0.5,30,0.5);return N(`Zn + Cu²⁺ → Zn²⁺ + Cu. On fait réagir ${fx(m)} g de zinc (M = 65,4 g/mol) avec un excès d'ions Cu²⁺. Masse de cuivre déposée (M = 63,5) :`,m/65.4*63.5,"g",[m,m/63.5*65.4,m*63.5])},
()=>{const C=ri(0.05,1,0.05),V=ri(50,500,50);return N(`Fe + Cu²⁺ → Fe²⁺ + Cu. ${V} mL de solution de Cu²⁺ à ${fx(C)} mol/L réagissent avec un excès de fer. Masse de cuivre déposée (M = 63,5) :`,C*V/1000*63.5,"g",[C*V*63.5,C*63.5,C*V/1000*56])},
()=>{const n=ri(0.01,1,0.01);return N(`Zn → Zn²⁺ + 2 e⁻. Nombre de moles d'électrons cédés par ${fx(n)} mol de zinc :`,2*n,"mol",[n,n/2,4*n])},
()=>{const C=ri(0.01,0.2,0.01),V=ri(10,30,1),C2=ri(0.01,0.2,0.01);return N(`Dosage : MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O. ${V} mL de MnO₄⁻ à ${fx(C)} mol/L réagissent. Quantité de Fe²⁺ dosée :`,5*C*V/1000,"mol",[C*V/1000,C*V/5000,5*C*V])},
()=>{const m=ri(0.5,30,0.5);return N(`Fe + Cu²⁺ → Fe²⁺ + Cu. Masse de fer (M = 56) consommée pour déposer ${fx(m)} g de cuivre (M = 63,5) :`,m/63.5*56,"g",[m,m/56*63.5,m*56])},
()=>{const n=ri(0.01,2,0.01);return N(`Cu²⁺ + 2 e⁻ → Cu. Quantité d'électrons captés pour former ${fx(n)} mol de cuivre :`,2*n,"mol",[n,n/2,3*n])},
()=>{const m=ri(0.5,20,0.5);return N(`2 Al + 3 Cu²⁺ → 2 Al³⁺ + 3 Cu. ${fx(m)} g d'aluminium (M = 27) réagissent avec un excès de Cu²⁺. Quantité de cuivre formée :`,m/27*1.5,"mol",[m/27,m/27/1.5,m/27*3])}
]),
// 7 Piles
chap([
["La quantité d'électricité débitée par une pile est :", "Q = I Δt = n(e⁻) F", "Q = I / Δt", "Q = n(e⁻) / F", "Q = E I"],
["Une réaction d'oxydoréduction est spontanée entre :", "l'oxydant le plus fort et le réducteur le plus fort", "l'oxydant le plus faible et le réducteur le plus faible", "deux oxydants", "deux réducteurs"],
["Dans une pile, le pôle négatif est :","l'électrode où se produit l'oxydation","l'électrode où se produit la réduction","le pont salin","la solution"],
["Dans la pile Daniell (Zn/Cu), le pôle positif est :","l'électrode de cuivre","l'électrode de zinc","le pont salin","la solution de ZnSO₄"],
["Le pont salin sert à :","assurer la continuité électrique et la neutralité des solutions","produire les électrons","filtrer","refroidir la pile"],
["La f.é.m. d'une pile se calcule par :","E = E°(pôle +) − E°(pôle −)","E = E°(−) − E°(+)","E = E°(+) + E°(−)","E = E°(+) × E°(−)"],
["L'électrode standard à hydrogène a un potentiel de :","0 V","1 V","−1 V","1,23 V"],
["À l'extérieur de la pile, les électrons circulent :","du pôle − vers le pôle +","du pôle + vers le pôle −","dans le pont salin","dans les deux sens"],
["Dans la pile Daniell, la masse de l'électrode de zinc :","diminue","augmente","ne change pas","double"],
["Dans la pile Daniell, la masse de l'électrode de cuivre :","augmente","diminue","ne change pas","s'annule"],
["Plus E° d'un couple est grand, plus son oxydant est :","fort","faible","neutre","réducteur"],
["Une pile usée est une pile dont :","la réaction est terminée (un réactif épuisé)","le pont salin est neuf","la f.é.m. a augmenté","les électrodes sont plus lourdes"],
["La cathode d'une pile est l'électrode où se produit :","la réduction","l'oxydation","la dissolution du métal toujours","rien"],
["Une pile transforme l'énergie :","chimique en énergie électrique","électrique en énergie chimique","lumineuse en chaleur","mécanique en chimique"]
],[
()=>{const c=[["Zn²⁺/Zn",-0.76],["Fe²⁺/Fe",-0.44],["Pb²⁺/Pb",-0.13],["Cu²⁺/Cu",0.34],["Ag⁺/Ag",0.8],["Al³⁺/Al",-1.66],["Ni²⁺/Ni",-0.25],["Mg²⁺/Mg",-2.37]];let a=pick(c),b=pick(c);while(a===b)b=pick(c);const E=Math.abs(a[1]-b[1]);return N(`Pile formée des couples ${a[0]} (E° = ${fx(a[1])} V) et ${b[0]} (E° = ${fx(b[1])} V). Sa f.é.m. :`,E,"V",[Math.abs(a[1]+b[1]),E/2,Math.abs(a[1])+Math.abs(b[1])+0.1],3)},
()=>{const c=[["Zn",-0.76],["Fe",-0.44],["Pb",-0.13],["Cu",0.34],["Ag",0.8],["Al",-1.66],["Ni",-0.25]];let a=pick(c),b=pick(c);while(a===b)b=pick(c);const p=a[1]>b[1]?a:b,n=a[1]>b[1]?b:a;return T(`Pile ${a[0]}/${b[0]} (E°(${a[0]}) = ${fx(a[1])} V ; E°(${b[0]}) = ${fx(b[1])} V). Le pôle positif est :`,`l'électrode de ${p[0]}`,[`l'électrode de ${n[0]}`,"le pont salin","les deux électrodes"])},
()=>{const I=ri(0.05,1,0.05),t=ri(10,600,10);return N(`Une pile débite ${fx(I)} A pendant ${t} min. Quantité d'électricité :`,I*t*60,"C",[I*t,I*t/60,I*t*3600])},
()=>{const I=ri(0.05,1,0.05),t=ri(10,300,10);const Q=I*t*60;return N(`Pile Daniell débitant ${fx(I)} A pendant ${t} min (F = 96 500 C/mol). Masse de zinc consommée (M = 65,4) :`,Q/96500/2*65.4,"g",[Q/96500*65.4,Q/96500/2,Q*65.4])},
()=>{const E=pick([1.1,1.56,1.5,1.2]),r=ri(0.5,2.5,0.5),I=ri(0.05,0.3,0.05);return N(`Pile de f.é.m. ${fx(E)} V et de résistance interne ${fx(r)} Ω débitant ${fx(I)} A. Tension à ses bornes :`,E-r*I,"V",[E+r*I,E,r*I])}
]),
// 8 Cinématique
chap([
["Dans un mouvement rectiligne uniforme (MRU), la vitesse est :","constante","nulle","croissante","décroissante"],
["Dans un MRUV, l'accélération est :","constante et non nulle","nulle","variable","toujours négative"],
["L'équation horaire d'un MRU s'écrit :","x = v t + x₀","x = ½ a t² + v₀ t + x₀","v = a t","x = a t"],
["L'équation horaire d'un MRUV s'écrit :","x = ½ a t² + v₀ t + x₀","x = v t + x₀","v = x / t","x = a / t"],
["Pour un MRUV, la relation indépendante du temps est :","v² − v₀² = 2 a (x − x₀)","v − v₀ = 2 a x","v² = a t","v = a x"],
["L'unité de l'accélération est :","m/s²","m/s","m","s"],
["1 m/s est égal à :","3,6 km/h","1 km/h","36 km/h","0,36 km/h"],
["Un mouvement est uniformément retardé si :","a et v sont de sens contraires","a et v sont de même sens","a = 0","v = 0 toujours"],
["La trajectoire est :","l'ensemble des positions successives du mobile","la vitesse du mobile","le temps du parcours","l'accélération"],
["Le mouvement d'un point dépend :","du référentiel choisi","de sa masse","de sa couleur","de sa température"],
["Dans un mouvement circulaire uniforme, la vitesse angulaire est :","constante","nulle","croissante","variable"],
["La relation entre vitesse linéaire et vitesse angulaire est :","v = R ω","v = ω / R","v = R / ω","v = R + ω"]
],[
()=>{const v=ri(1,40),t=ri(1,120);return N(`Un mobile en MRU à ${v} m/s pendant ${t} s. Distance parcourue :`,v*t,"m",[v/t,t/v,v+t])},
()=>{const v=ri(10,150,5);return N(`Convertir ${v} km/h en m/s :`,v/3.6,"m/s",[v*3.6,v/36,v/1000])},
()=>{const v=ri(1,50,0.5);return N(`Convertir ${fx(v)} m/s en km/h :`,v*3.6,"km/h",[v/3.6,v*36,v*1000])},
()=>{const a=ri(0.5,5,0.5),t=ri(1,20);return N(`Un mobile part du repos avec a = ${fx(a)} m/s². Distance parcourue en ${t} s :`,0.5*a*t*t,"m",[a*t*t,a*t,0.5*a*t])},
()=>{const a=ri(0.5,5,0.5),t=ri(1,20),v0=ri(0,10);return N(`MRUV : v₀ = ${v0} m/s, a = ${fx(a)} m/s². Vitesse à t = ${t} s :`,v0+a*t,"m/s",[a*t,v0*t+a,v0+0.5*a*t])},
()=>{const v0=ri(5,30),a=ri(1,8,0.5);return N(`Une voiture roulant à ${v0} m/s freine avec une décélération de ${fx(a)} m/s². Distance de freinage :`,v0*v0/(2*a),"m",[v0*v0/a,v0/a,v0*v0*a/2])},
()=>{const v0=ri(5,30),a=ri(1,8,0.5);return N(`Une voiture à ${v0} m/s freine avec une décélération de ${fx(a)} m/s². Durée du freinage :`,v0/a,"s",[v0*a,v0*v0/(2*a),a/v0])},
()=>{const R=ri(0.1,5,0.1),w=ri(1,30);return N(`Un point tourne sur un cercle de rayon ${fx(R)} m à ω = ${w} rad/s. Vitesse linéaire :`,R*w,"m/s",[w/R,R/w,2*Math.PI*R*w])},
()=>{const n=ri(10,3000,10);return N(`Une roue tourne à ${n} tours/min. Vitesse angulaire :`,n*2*Math.PI/60,"rad/s",[n/60,n*2*Math.PI,n*60/(2*Math.PI)])},
()=>{const v1=ri(5,30),v2=ri(5,30),d=ri(100,2000,50);return N(`Deux mobiles partent l'un vers l'autre, distants de ${d} m, à ${v1} m/s et ${v2} m/s (MRU). Instant de la rencontre :`,d/(v1+v2),"s",[d/Math.abs(v1-v2||1),d/v1,d*(v1+v2)])}
]),
// 9 Travail et puissance
chap([
["Le travail d'une force constante s'écrit :","W = F × AB × cos α","W = F × AB × sin α","W = F / AB","W = F × t"],
["L'unité du travail est :","le joule (J)","le watt (W)","le newton (N)","le pascal"],
["Le travail est moteur quand :","0 ≤ α < 90°","α = 90°","90° < α ≤ 180°","α = 180° toujours"],
["Le travail est résistant quand :","90° < α ≤ 180°","0 ≤ α < 90°","α = 0","α = 90°"],
["Une force perpendiculaire au déplacement a un travail :","nul","maximal","négatif","infini"],
["Le travail du poids entre A et B vaut :","m g (z_A − z_B)","m g (z_B − z_A)","m g AB","0 toujours"],
["Le travail du poids :","ne dépend pas du chemin suivi","dépend du chemin suivi","est toujours nul","est toujours négatif"],
["La puissance moyenne s'écrit :","P = W / t","P = W × t","P = t / W","P = W + t"],
["L'unité de la puissance est :","le watt (W)","le joule","le newton","le kilogramme"],
["La puissance instantanée d'une force s'écrit :","P = F × v × cos α","P = F / v","P = F × t","P = m × v"],
["1 cheval-vapeur (ch) vaut environ :","736 W","100 W","1 000 W","10 W"],
["Le travail de la réaction normale d'un support pendant un glissement est :","nul","positif","négatif","égal au poids"]
],[
()=>{const F=ri(5,500,5),d=ri(1,50),a=pick([0,30,45,60,90,120,180]);return N(`Une force de ${F} N déplace son point d'application de ${d} m ; angle entre force et déplacement : ${a}°. Travail :`,F*d*cosd(a),"J",[F*d,F*d*sind(a)||F*d/2,-F*d*cosd(a)||F*d*2])},
()=>{const m=ri(1,100),h=ri(1,50);return N(`Travail du poids d'un corps de ${m} kg qui descend de ${h} m (g = 10 N/kg) :`,m*10*h,"J",[-m*10*h,m*h,m*10/h])},
()=>{const m=ri(1,100),h=ri(1,50);return N(`Travail du poids d'un corps de ${m} kg qui monte de ${h} m (g = 10 N/kg) :`,-m*10*h,"J",[m*10*h,m*h,-m*h])},
()=>{const W=ri(100,50000,100),t=ri(1,300);return N(`Un travail de ${fx(W)} J est effectué en ${t} s. Puissance moyenne :`,W/t,"W",[W*t,t/W,W/t/1000])},
()=>{const F=ri(10,2000,10),v=ri(0.5,30,0.5);return N(`Une force de ${F} N, parallèle à la vitesse, s'applique à un objet à ${fx(v)} m/s. Puissance :`,F*v,"W",[F/v,v/F,F*v/2])},
()=>{const m=ri(1,80),L=ri(1,20),a=ri(5,60,5);return N(`Un corps de ${m} kg descend un plan incliné de ${a}° sur ${L} m (g = 10 N/kg). Travail du poids :`,m*10*L*Math.sin(a*DR),"J",[m*10*L*Math.cos(a*DR),m*10*L,-m*10*L*Math.sin(a*DR)])},
()=>{const P=ri(100,5000,100),t=ri(1,60);return N(`Un moteur de ${P} W fonctionne ${t} min. Travail fourni :`,P*t*60,"J",[P*t,P/t,P*t*3600])},
()=>{const m=ri(50,2000,50),h=ri(2,30),t=ri(5,120);return N(`Une grue soulève ${m} kg de ${h} m en ${t} s à vitesse constante (g = 10 N/kg). Puissance :`,m*10*h/t,"W",[m*10*h,m*h/t,m*10*t/h])},
()=>{const f=ri(5,200,5),d=ri(1,100);return N(`Une force de frottement de ${f} N s'oppose au déplacement sur ${d} m. Travail des frottements :`,-f*d,"J",[f*d,0,-f/d])}
]),
// 10 Énergie mécanique
chap([
["L'énergie cinétique s'écrit :","Ec = ½ m v²","Ec = m v","Ec = m g h","Ec = ½ k x²"],
["L'énergie potentielle de pesanteur s'écrit :","Epp = m g z (+ constante)","Epp = ½ m v²","Epp = ½ k x²","Epp = m v"],
["L'énergie potentielle élastique d'un ressort s'écrit :","Epe = ½ k x²","Epe = k x","Epe = m g x","Epe = ½ m x²"],
["Théorème de l'énergie cinétique :","ΔEc = somme des travaux des forces","ΔEc = 0 toujours","ΔEc = m g h toujours","ΔEc = puissance"],
["L'énergie mécanique est :","Em = Ec + Ep","Em = Ec − Ep","Em = Ec × Ep","Em = Ep seulement"],
["En l'absence de frottements, l'énergie mécanique :","se conserve","augmente","diminue","s'annule"],
["En présence de frottements, l'énergie mécanique :","diminue","augmente","se conserve","double"],
["Si la vitesse double, l'énergie cinétique est :","multipliée par 4","multipliée par 2","divisée par 2","inchangée"],
["Un corps qui tombe sans frottement : son énergie potentielle se transforme en :","énergie cinétique","énergie chimique","énergie électrique","rien"],
["L'énergie cinétique est toujours :","positive ou nulle","négative","constante","égale à l'énergie potentielle"],
["L'énergie perdue par frottements se retrouve sous forme :","de chaleur","de masse","de lumière uniquement","d'énergie potentielle"],
["Au point le plus haut d'un saut vertical, la vitesse est :","nulle","maximale","égale à g","constante"]
],[
()=>{const m=ri(0.1,1500,0.1),v=ri(1,40);return N(`Énergie cinétique d'un corps de ${fx(m)} kg à ${v} m/s :`,0.5*m*v*v,"J",[m*v*v,0.5*m*v,m*v])},
()=>{const m=ri(0.1,100,0.1),h=ri(1,100);return N(`Énergie potentielle de pesanteur d'un corps de ${fx(m)} kg à ${h} m (référence au sol, g = 10 N/kg) :`,m*10*h,"J",[m*h,0.5*m*10*h,m*10/h])},
()=>{const k=ri(10,500,10),x=ri(1,20);return N(`Énergie potentielle élastique d'un ressort (k = ${k} N/m) comprimé de ${x} cm :`,0.5*k*(x/100)**2,"J",[k*x/100,0.5*k*x*x,k*(x/100)**2])},
()=>{const h=ri(1,80);return N(`Un corps tombe sans vitesse initiale d'une hauteur de ${h} m sans frottements (g = 10 N/kg). Vitesse à l'arrivée au sol (v = √<span class="rt">2 g h</span>) :`,Math.sqrt(20*h),"m/s",[20*h,Math.sqrt(10*h),10*h])},
()=>{const v=ri(2,30);return N(`On lance un corps verticalement vers le haut à ${v} m/s (g = 10 N/kg, sans frottements). Hauteur maximale :`,v*v/20,"m",[v*v/10,v/20,v/10])},
()=>{const m=ri(1,20),v1=ri(1,10),v2=ri(11,30);return N(`La vitesse d'un corps de ${m} kg passe de ${v1} m/s à ${v2} m/s. Somme des travaux des forces :`,0.5*m*(v2*v2-v1*v1),"J",[0.5*m*(v2-v1)**2,m*(v2*v2-v1*v1),0.5*m*(v2*v2+v1*v1)])},
()=>{const m=ri(0.5,10,0.5),h=ri(1,20),v=ri(1,Math.floor(Math.sqrt(20*h))-1);const W=0.5*m*v*v-m*10*h;return N(`Un corps de ${fx(m)} kg glisse d'une hauteur de ${h} m sans vitesse initiale et arrive en bas à ${v} m/s (g = 10 N/kg). Travail des frottements :`,W,"J",[-W,m*10*h,0.5*m*v*v])},
()=>{const k=ri(50,500,10),x=ri(2,20),m=ri(0.05,1,0.05);return N(`Un ressort (k = ${k} N/m) comprimé de ${x} cm lance horizontalement une bille de ${fx(m)} kg sans frottements. Vitesse de la bille :`,Math.sqrt(k*(x/100)**2/m),"m/s",[k*(x/100)**2/m,Math.sqrt(k*x*x/m),Math.sqrt(k*(x/100)/m)])},
()=>{const m=ri(1,10),L=ri(1,10),a=ri(10,60,5);return N(`Un corps de ${m} kg part du repos et glisse sans frottements sur ${L} m le long d'un plan incliné de ${a}° (g = 10 N/kg). Vitesse finale :`,Math.sqrt(2*10*L*Math.sin(a*DR)),"m/s",[Math.sqrt(2*10*L),Math.sqrt(2*10*L*Math.cos(a*DR)),2*10*L*Math.sin(a*DR)])}
]),
// 11 Transferts thermiques
chap([
["La chaleur reçue par un corps sans changement d'état s'écrit :","Q = m c Δθ","Q = m L","Q = m g h","Q = c / m"],
["La capacité thermique massique c s'exprime en :","J·kg⁻¹·K⁻¹","J","W","kg/J"],
["La chaleur latente de fusion L s'exprime en :","J/kg","J·kg⁻¹·K⁻¹","W","K"],
["La chaleur nécessaire à la fusion d'une masse m s'écrit :","Q = m L_f","Q = m c Δθ","Q = L_f / m","Q = m + L_f"],
["Dans un calorimètre isolé, la somme des chaleurs échangées est :","nulle","positive","négative","infinie"],
["La capacité thermique massique de l'eau vaut environ :","4 180 J·kg⁻¹·K⁻¹","418 J·kg⁻¹·K⁻¹","1 J·kg⁻¹·K⁻¹","100 J·kg⁻¹·K⁻¹"],
["Un corps qui se refroidit :","cède de la chaleur (Q < 0)","reçoit de la chaleur","ne change pas d'énergie","gagne de la masse"],
["Les trois modes de transfert thermique sont :","conduction, convection, rayonnement","fusion, ébullition, condensation","réflexion, réfraction, diffusion","oxydation, réduction, neutralisation"],
["Une variation de 1 °C correspond à une variation de :","1 K","273 K","0,5 K","10 K"],
["0 °C correspond à :","273 K","0 K","100 K","−273 K"],
["Le transfert de chaleur se fait spontanément :","du corps chaud vers le corps froid","du froid vers le chaud","dans les deux sens également","jamais"],
["Le métal est un bon conducteur thermique, le bois est :","un mauvais conducteur (isolant thermique)","un excellent conducteur","un métal","une source de chaleur"]
],[
()=>{const m=ri(0.1,10,0.1),d=ri(5,80);return N(`Chaleur nécessaire pour chauffer ${fx(m)} kg d'eau de ${d} °C (c = 4 180 J·kg⁻¹·K⁻¹) :`,m*4180*d,"J",[4180*d,m*4180,m*d])},
()=>{const m=ri(0.1,5,0.1),c=pick([450,900,385,130]),d=ri(5,200,5);return N(`Chaleur pour chauffer ${fx(m)} kg d'un métal (c = ${c} J·kg⁻¹·K⁻¹) de ${d} °C :`,m*c*d,"J",[c*d,m*c,m*d])},
()=>{const m=ri(0.05,5,0.05);return N(`Chaleur nécessaire pour faire fondre ${fx(m)} kg de glace à 0 °C (L_f = 334 kJ/kg) :`,m*334,"kJ",[334/m,m*4.18,m*3.34])},
()=>{const m1=ri(0.1,1,0.05),t1=ri(10,30),m2=ri(0.1,1,0.05),t2=ri(50,90);return N(`On mélange ${fx(m1)} kg d'eau à ${t1} °C et ${fx(m2)} kg d'eau à ${t2} °C (calorimètre parfait). Température finale :`,(m1*t1+m2*t2)/(m1+m2),"°C",[(t1+t2)/2,(m1*t2+m2*t1)/(m1+m2),t2-t1])},
()=>{const Q=ri(1000,500000,1000),m=ri(0.5,5,0.5);return N(`Une masse de ${fx(m)} kg d'eau reçoit ${fx(Q)} J (c = 4 180 J·kg⁻¹·K⁻¹). Élévation de température :`,Q/(m*4180),"°C",[Q/4180,Q*m/4180,Q/m])},
()=>{const P=ri(500,3000,100),m=ri(0.5,3,0.5),d=ri(20,80,5);return N(`Une bouilloire de ${P} W chauffe ${fx(m)} kg d'eau de ${d} °C (pertes négligées, c = 4 180). Durée du chauffage :`,m*4180*d/P,"s",[P/(m*4180*d),m*4180*d,m*4180*d/P/60])},
()=>{const t=ri(-50,150);return N(`Convertir ${t} °C en kelvins :`,t+273,"K",[t-273,273-t,t])},
()=>{const m=ri(0.1,2,0.1),c=pick([450,900,385]),t1=ri(100,300,10),me=ri(0.2,2,0.1),te=ri(10,25);const tf=(m*c*t1+me*4180*te)/(m*c+me*4180);return N(`Un bloc de ${fx(m)} kg (c = ${c}) à ${t1} °C est plongé dans ${fx(me)} kg d'eau à ${te} °C. Température d'équilibre :`,tf,"°C",[(t1+te)/2,(m*t1+me*te)/(m+me),te+(t1-te)*m/me])}
]),
// 12 Champ magnétique
chap([
["L'unité du champ magnétique est :","le tesla (T)","le volt","le newton","le weber par mètre"],
["Le champ magnétique se mesure avec :","un teslamètre","un voltmètre","un ampèremètre","un dynamomètre"],
["À l'extérieur d'un aimant, les lignes de champ vont :","du pôle Nord vers le pôle Sud","du Sud vers le Nord","en cercles autour de l'aimant","nulle part"],
["Deux pôles de même nom :","se repoussent","s'attirent","n'interagissent pas","s'annulent"],
["Le champ à l'intérieur d'un long solénoïde est :","uniforme","nul","radial","variable au hasard"],
["Le champ au centre d'un solénoïde s'écrit :","B = μ₀ n I","B = μ₀ I / n","B = n / (μ₀ I)","B = μ₀ + n I"],
["Dans B = μ₀ n I, n est :","le nombre de spires par mètre","le nombre total de spires","l'intensité","la longueur"],
["μ₀ vaut :","4π × 10⁻⁷ SI","9 × 10⁹ SI","6,67 × 10⁻¹¹ SI","1,6 × 10⁻¹⁹ SI"],
["Une aiguille aimantée s'oriente :","selon les lignes de champ","perpendiculairement aux lignes","au hasard","toujours vers l'est"],
["Si l'on inverse le sens du courant dans un solénoïde, le champ :","change de sens","s'annule","double","ne change pas"],
["Le champ magnétique terrestre a une composante horizontale d'environ :","2 × 10⁻⁵ T","2 T","200 T","2 × 10⁵ T"],
["Le pôle Nord d'une aiguille aimantée pointe vers :","le Nord géographique","le Sud géographique","l'Est","le haut"]
],[
()=>{const N0=ri(100,2000,50),L=ri(0.1,1,0.05),I=ri(0.1,5,0.1);return N(`Solénoïde de ${N0} spires, longueur ${fx(L)} m, parcouru par ${fx(I)} A. Champ au centre (μ₀ = 4π × 10⁻⁷) :`,4*Math.PI*1e-7*N0/L*I,"T",[4*Math.PI*1e-7*N0*I,4*Math.PI*1e-7*N0*L*I,1e-7*N0/L*I])},
()=>{const n=ri(500,5000,100),I=ri(0.1,5,0.1);return N(`Solénoïde comportant ${n} spires par mètre, parcouru par ${fx(I)} A. Champ (μ₀ = 4π × 10⁻⁷) :`,4*Math.PI*1e-7*n*I,"T",[4*Math.PI*1e-7*n/I,1e-7*n*I,4*Math.PI*n*I])},
()=>{const B=ri(1,20)*1e-3,n=ri(500,5000,100);return N(`On veut B = ${fx(B)} T dans un solénoïde de ${n} spires/m (μ₀ = 4π × 10⁻⁷). Intensité nécessaire :`,B/(4*Math.PI*1e-7*n),"A",[B*4*Math.PI*1e-7*n,B/n,n/B])},
()=>{const a=ri(5,85);const B1=2e-5,B2=B1*Math.tan(a*DR);return N(`Une aiguille aimantée dévie de ${a}° sous l'effet d'un champ B perpendiculaire au champ terrestre horizontal B_h = 2 × 10⁻⁵ T. Valeur de B (B = B_h tan α) :`,B2,"T",[B1*Math.sin(a*DR),B1*Math.cos(a*DR),B1/Math.tan(a*DR)])},
()=>{const B1=ri(1,10),B2=ri(1,10);return N(`Deux champs perpendiculaires de ${B1} mT et ${B2} mT se superposent. Intensité du champ résultant :`,Math.sqrt(B1*B1+B2*B2),"mT",[B1+B2,Math.abs(B1-B2),B1*B2])},
()=>{const B1=ri(1,10),B2=ri(1,10);return N(`Deux champs perpendiculaires de ${B1} mT et ${B2} mT : angle du champ résultant avec le premier :`,Math.atan(B2/B1)/DR,"°",[Math.atan(B1/B2)/DR,45,90-Math.atan(B1/B2)/DR+5],3)}
]),
// 13 Champ électrostatique et ddp
chap([
["Le travail de la force électrique sur une charge q entre A et B est :","W = q U_AB","W = q / U_AB","W = U_AB / q","W = q + U_AB"],
["Dans un champ uniforme, U_AB vaut :","E × AB × cos α (projection sur E)","E / AB","AB / E","E + AB"],
["Le potentiel électrique diminue :","dans le sens des lignes de champ","dans le sens contraire","jamais","au hasard"],
["L'unité de la différence de potentiel est :","le volt","le coulomb","le newton","le tesla"],
["Le travail de la force électrique :","ne dépend pas du chemin suivi","dépend du chemin","est toujours nul","est toujours positif"],
["Un électron-volt (eV) vaut :","1,6 × 10⁻¹⁹ J","1 J","9,1 × 10⁻³¹ J","1,6 × 10¹⁹ J"],
["Le champ électrique est dirigé :","vers les potentiels décroissants","vers les potentiels croissants","perpendiculairement aux équipotentielles vers le haut","au hasard"],
["Les surfaces équipotentielles dans un champ uniforme sont :","des plans perpendiculaires aux lignes de champ","des plans parallèles aux lignes","des sphères","des cylindres"],
["La force électrique sur un électron est :","de sens opposé au champ","de même sens que le champ","nulle","perpendiculaire au champ"],
["Entre deux plaques P et N, le champ va :","de la plaque positive vers la plaque négative","de la négative vers la positive","nulle part","dans les deux sens"],
["L'énergie potentielle électrique d'une charge q au potentiel V est :","Ep = q V","Ep = q / V","Ep = V / q","Ep = q + V"],
["Une charge déplacée sur une équipotentielle :","reçoit un travail nul","reçoit un travail maximal","perd sa charge","accélère toujours"]
],[
()=>{const q=ri(1,100),U=ri(10,5000,10);return N(`Travail de la force électrique sur une charge de ${q} nC entre A et B avec U_AB = ${U} V :`,q*1e-9*U,"J",[q*U,q*1e-9/U,U/(q*1e-9)])},
()=>{const E=ri(100,10000,100),d=ri(1,50),a=pick([0,30,45,60,90]);return N(`Champ uniforme ${fx(E)} V/m ; AB = ${d} cm fait un angle de ${a}° avec le champ. U_AB :`,E*d/100*cosd(a),"V",[E*d*cosd(a)||E*d,E*d/100,E*d/100*sind(a)||E*d/50])},
()=>{const U=ri(10,5000,10);return N(`Un électron est accéléré sous une tension de ${U} V. Énergie cinétique gagnée :`,U*1.6e-19,"J",[U,U/1.6e-19,U*9.1e-31])},
()=>{const U=ri(10,5000,10);return N(`Énergie gagnée en eV par un électron accéléré sous ${U} V :`,U,"eV",[U*1.6e-19,U/2,2*U])},
()=>{const U=ri(100,2000,50);return N(`Un électron (m = 9,1 × 10⁻³¹ kg) part du repos et est accéléré sous ${U} V. Vitesse acquise (v = √<span class="rt">2 e U / m</span>) :`,Math.sqrt(2*1.6e-19*U/9.1e-31),"m/s",[2*1.6e-19*U/9.1e-31,Math.sqrt(1.6e-19*U/9.1e-31),Math.sqrt(2*U/9.1e-31)])},
()=>{const VA=ri(-100,100,5),VB=ri(-100,100,5),q=ri(1,10);if(VA===VB)return N("V_A = 50 V ; V_B = 20 V. U_AB :",30,"V",[-30,70,2.5]);return N(`Une charge de ${q} μC passe de A (V_A = ${VA} V) à B (V_B = ${VB} V). Travail de la force électrique :`,q*1e-6*(VA-VB),"J",[q*1e-6*(VB-VA),q*(VA-VB),q*1e-6*(VA+VB)])},
()=>{const U=ri(50,5000,50),d=ri(0.5,10,0.5);return N(`Deux plaques distantes de ${fx(d)} cm sont soumises à ${U} V. Champ :`,U/(d/100),"V/m",[U*d,U/d,U*d/100])}
]),
// 14 Puissance électrique
chap([
["Un générateur (E, r) fournit la puissance maximale à un résistor R lorsque :", "R = r", "R = 0", "R = 2 r", "R est infinie"],
["La puissance maximale qu'un générateur (E, r) peut fournir est :", "P_max = E² / (4 r)", "P_max = E² / r", "P_max = E² / (2 r)", "P_max = E r"],
["n générateurs identiques (E, r) en parallèle équivalent à un générateur :", "(E ; r / n)", "(n E ; n r)", "(E ; n r)", "(n E ; r / n)"],
["La puissance reçue par une portion de circuit est :","P = U_AB × I","P = U_AB / I","P = I / U_AB","P = R / I"],
["L'énergie reçue pendant t est :","W = U I t","W = U I / t","W = U t / I","W = U + I + t"],
["La loi de Joule s'écrit :","P = R I²","P = R I","P = R / I²","P = I / R"],
["Un conducteur ohmique transforme l'énergie électrique en :","chaleur","énergie mécanique","énergie chimique","lumière seulement"],
["Un moteur transforme l'énergie électrique principalement en :","énergie mécanique (et un peu de chaleur)","énergie chimique","énergie nucléaire","masse"],
["Pour un récepteur actif, P_utile = E' I et P_Joule =","r' I²","E' I","U I","E'/r'"],
["Le rendement d'un moteur est :","E' / U","U / E'","r' / E'","I / U"],
["Un générateur fournit au circuit la puissance :","U I = E I − r I²","E I + r I²","r I²","E / I"],
["1 kWh vaut :","3,6 × 10⁶ J","3 600 J","1 000 J","3,6 J"],
["L'effet Joule est utilisé dans :","les radiateurs et fers à repasser","les piles","les aimants","les lentilles"],
["Le fusible protège un circuit grâce à :","l'effet Joule (il fond)","l'effet photoélectrique","la réflexion","l'induction"],
["Pour un conducteur ohmique, P peut aussi s'écrire :","P = U² / R","P = U R","P = R / U²","P = U / R²"]
],[
()=>{const U=ri(1,230),I=ri(0.1,10,0.1);return N(`Puissance reçue par un dipôle : U = ${U} V, I = ${fx(I)} A :`,U*I,"W",[U/I,I/U,U*I*I])},
()=>{const R=ri(1,500),I=ri(0.1,5,0.1);return N(`Puissance dissipée par effet Joule dans ${R} Ω traversé par ${fx(I)} A :`,R*I*I,"W",[R*I,R/I,R*I*I/2])},
()=>{const U=ri(6,230),R=ri(5,500,5);return N(`Puissance dissipée par un conducteur ohmique de ${R} Ω sous ${U} V :`,U*U/R,"W",[U*R,U/R,R/(U*U)])},
()=>{const Ep=ri(3,200),rp=ri(0.5,10,0.5),I=ri(0.1,5,0.1);return N(`Moteur (E' = ${Ep} V, r' = ${fx(rp)} Ω) traversé par ${fx(I)} A. Puissance utile (mécanique) :`,Ep*I,"W",[(Ep+rp*I)*I,rp*I*I,Ep/I])},
()=>{const Ep=ri(3,200),rp=ri(0.5,10,0.5),I=ri(0.1,5,0.1);return N(`Moteur (E' = ${Ep} V, r' = ${fx(rp)} Ω) traversé par ${fx(I)} A. Rendement :`,100*Ep/(Ep+rp*I),"%",[100*rp*I/(Ep+rp*I),100*(Ep+rp*I)/Ep,100*Ep/(rp*I+1)])},
()=>{const P=ri(100,3000,100),t=ri(1,10,0.5);return N(`Un appareil de ${P} W fonctionne ${fx(t)} h. Énergie consommée :`,P*t/1000,"kWh",[P*t,P*t*3600,P/t])},
()=>{const E=ri(6,24),r=ri(0.5,3,0.5),I=ri(0.1,Math.min(3,Math.floor(10*0.6*E/r)/10),0.1);return N(`Générateur (E = ${E} V, r = ${fx(r)} Ω) débitant ${fx(I)} A. Puissance fournie au circuit extérieur :`,(E-r*I)*I,"W",[E*I,r*I*I,(E+r*I)*I])},
()=>{const R=ri(10,200,10),I=ri(0.5,5,0.5),t=ri(1,30);return N(`Chaleur dégagée par un résistor de ${R} Ω parcouru par ${fx(I)} A pendant ${t} min :`,R*I*I*t*60,"J",[R*I*I*t,R*I*t*60,R*I*I/t])}
]),
// 15 Condensateur
chap([
["La charge d'un condensateur s'écrit :","Q = C U","Q = C / U","Q = U / C","Q = C + U"],
["L'unité de la capacité est :","le farad (F)","le coulomb","le volt","l'henry"],
["Un condensateur plan a pour capacité :","C = ε S / e","C = ε e / S","C = S e / ε","C = ε / (S e)"],
["L'énergie stockée dans un condensateur est :","E = ½ C U²","E = C U","E = ½ C U","E = C² U"],
["Pour des condensateurs en dérivation :","C_eq = C₁ + C₂","1 / C_eq = 1 / C₁ + 1 / C₂","C_eq = C₁ × C₂","C_eq = 0"],
["Pour des condensateurs en série :","1 / C_eq = 1 / C₁ + 1 / C₂","C_eq = C₁ + C₂","C_eq = C₁ − C₂","C_eq = C₁ × C₂"],
["Les armatures d'un condensateur chargé portent :","des charges opposées +Q et −Q","des charges identiques","aucune charge","seulement des charges positives"],
["Entre les armatures d'un condensateur se trouve :","un isolant (diélectrique)","un conducteur","un générateur","un aimant"],
["1 μF est égal à :","10⁻⁶ F","10⁻³ F","10⁻⁹ F","10⁶ F"],
["Si la tension double, l'énergie stockée est :","multipliée par 4","multipliée par 2","divisée par 2","inchangée"],
["La tension de claquage est :","la tension maximale supportée par le diélectrique","la tension nominale minimale","la tension de la pile","la tension nulle"],
["Pour un condensateur plan, si l'on rapproche les armatures, la capacité :","augmente","diminue","ne change pas","s'annule"]
],[
()=>{const C=ri(1,1000),U=ri(1,200);return N(`Charge d'un condensateur de ${C} μF sous ${U} V :`,C*1e-6*U,"C",[C*U,C*1e-6/U,U/(C*1e-6)])},
()=>{const C=ri(1,1000),U=ri(1,200);return N(`Énergie stockée dans un condensateur de ${C} μF sous ${U} V :`,0.5*C*1e-6*U*U,"J",[C*1e-6*U,C*1e-6*U*U,0.5*C*U*U])},
()=>{const a=ri(1,500),b=ri(1,500);return N(`Capacité équivalente de ${a} μF et ${b} μF en dérivation :`,a+b,"μF",[a*b/(a+b),Math.abs(a-b),a*b])},
()=>{const a=ri(1,500),b=ri(1,500);return N(`Capacité équivalente de ${a} μF et ${b} μF en série :`,a*b/(a+b),"μF",[a+b,(a+b)/2,a*b])},
()=>{const S=ri(10,500,10),e=ri(0.1,5,0.1),er=pick([1,2,4,5]);const C=8.85e-12*er*S*1e-4/(e*1e-3);return N(`Condensateur plan : S = ${S} cm², e = ${fx(e)} mm, ε_r = ${er} (ε₀ = 8,85 × 10⁻¹² SI). Capacité :`,C,"F",[C*1000,C/1000,8.85e-12*er*S/e])},
()=>{const Q=ri(1,500),U=ri(1,100);return N(`Un condensateur porte ${Q} μC sous ${U} V. Capacité :`,Q/U,"μF",[Q*U,U/Q,Q/U*1000])},
()=>{const C=ri(10,1000,10),I=ri(1,100),t=ri(1,60);return N(`Un condensateur de ${C} μF est chargé par un courant constant de ${I} μA pendant ${t} s. Tension atteinte :`,I*t/C,"V",[C/(I*t),I*C*t,I/C])}
]),
// 16 Courant alternatif
chap([
["Le rapport de transformation d'un transformateur parfait est :", "m = N₂ / N₁ = U₂ / U₁", "m = N₁ / N₂ = U₂ / U₁", "m = N₁ × N₂", "m = I₂ / I₁"],
["Un transformateur est abaisseur de tension si :", "N₂ < N₁", "N₂ > N₁", "N₂ = N₁", "N₁ = 0"],
["La valeur efficace d'une tension sinusoïdale est :","U = U_max / √<span class=\"rt\">2</span>","U = U_max × √<span class=\"rt\">2</span>","U = U_max / 2","U = 2 U_max"],
["La fréquence est liée à la période par :","f = 1 / T","f = T","f = 2T","f = T / 2"],
["La pulsation s'écrit :","ω = 2π f","ω = f / 2π","ω = π f","ω = 2 f"],
["L'unité de la fréquence est :","le hertz (Hz)","la seconde","le volt","le radian"],
["La fréquence du secteur en Mauritanie est :","50 Hz","60 Hz","220 Hz","100 Hz"],
["Un voltmètre en mode AC mesure :","la valeur efficace","la valeur maximale","la valeur moyenne nulle","la période"],
["La tension sinusoïdale s'écrit :","u = U_max cos(ω t + φ)","u = U_max t","u = U_max / t","u = ω t"],
["La valeur moyenne d'une tension sinusoïdale sur une période est :","nulle","égale à U_max","égale à U_eff","infinie"],
["Un oscilloscope permet de mesurer :","la période et la tension maximale","seulement la valeur efficace","l'intensité directement","la résistance"],
["Un alternateur transforme l'énergie :","mécanique en énergie électrique","électrique en mécanique","chimique en électrique","lumineuse en électrique"],
["Dans un conducteur ohmique en alternatif, la puissance moyenne est :","P = U_eff I_eff","P = U_max I_max","P = 0","P = U_max / I_eff"],
["Un transformateur fonctionne :","en courant alternatif","en courant continu","sans courant","avec une pile"]
],[
()=>{const U=pick([12,24,110,220,230,380]);return N(`Tension efficace ${U} V. Tension maximale (U_max = U × √<span class="rt">2</span>) :`,U*Math.SQRT2,"V",[U/Math.SQRT2,2*U,U])},
()=>{const Um=ri(5,400,5);return N(`Tension maximale ${Um} V. Tension efficace :`,Um/Math.SQRT2,"V",[Um*Math.SQRT2,Um/2,Um])},
()=>{const T=ri(1,100);return N(`Période ${T} ms. Fréquence :`,1000/T,"Hz",[T,T/1000,1/T])},
()=>{const f=ri(10,1000,10);return N(`Fréquence ${f} Hz. Pulsation :`,2*Math.PI*f,"rad/s",[f/(2*Math.PI),Math.PI*f,2*f])},
()=>{const d=ri(1,10,0.5),s=pick([0.5,1,2,5,10]);return N(`Oscilloscope : la période occupe ${fx(d)} divisions ; balayage ${fx(s)} ms/div. Fréquence :`,1000/(d*s),"Hz",[d*s,1/(d*s),100/(d*s)])},
()=>{const d=ri(1,5,0.5),s=pick([1,2,5,10,20,50]);return N(`Oscilloscope : U_max occupe ${fx(d)} divisions ; sensibilité ${s} V/div. Tension efficace :`,d*s/Math.SQRT2,"V",[d*s,d*s*Math.SQRT2,d/s])},
()=>{const U=ri(10,230),R=ri(10,500,10);return N(`Un résistor de ${R} Ω est alimenté sous ${U} V efficaces. Puissance moyenne :`,U*U/R,"W",[2*U*U/R,U/R,U*R])},
()=>{const N1=ri(100,2000,50),N2=ri(10,500,10),U1=pick([220,230,110]);return N(`Transformateur : N₁ = ${N1} spires, N₂ = ${N2} spires, U₁ = ${U1} V. Tension secondaire U₂ = U₁ × N₂ / N₁ :`,U1*N2/N1,"V",[U1*N1/N2,U1,N2/N1])}
])
];
