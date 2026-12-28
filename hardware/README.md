# Zmajevi / P1S — v4, brez napisa

**CAD koncept za pregled, ne potrjen za uporabo na tiskalniku.**

Trije glavni STL-deli so v `STL-3-LOČENI-DELI`. V primerjavi z v3 je spremenjeno samo držalo pisala: zapolnjena je gravura na ravni zgornji ploskvi. Zunanji gabariti in geometrija ostalih delov so ohranjeni. `validation-v4.json` preverja spremembo, odsotnost sedmih odprtin v zgornji ploskvi, veljavnost geometrije in kakovost mreže. Nosilec in vijak sta kopirana iz v3 brez sprememb. V mapi `CAD` sta sestav in posamezni STEP-deli; dodatni vložki so neobvezni v svoji mapi.

V3 je združil glavni in stranski nosilec, zaporo in vzmet v eno telo. Originalni tečaj zapore je fiksiran, zato njegove gibljivosti koncept ne ohranja. V3 statična CAD-preverjanja so v `validation-v3.json`. Pri originalnem vijaku in držalu ostaja manjše izračunano prekrivanje 0,141 mm³; v4 ga ni spreminjal. Fizična prileganje, vzmetna karakteristika, trdnost in gibanje niso potrjeni; dejanska tiskalna glava P1S in šoba nista modelirani. Ni G-kode ali navodil za namestitev na hotend. Potreben je strokoven pregled fizičnih odmikov in mehanske funkcije.

Original model: https://github.com/gtls64/p1s-pen-plotter, commit `086a4d56dc0a8af6294d29b299c900401b80a59d`. MIT notice retained in `LICENSE-original.txt`. Removal of the surface marking does not remove source attribution or license. New CAD modifications and scripts are offered under MIT.
