# Bokstavsordningen – koncept

**Mål (en sak):** ordna ord i alfabetisk ordning.
**Målgrupp:** svenska åk 1–3 (6–9 år). Katalogens cell Språk × 3–6 hade tre appar före (Rumsorden, Glosjakten, Ordklassjakten), ingen om alfabetet.
**Kärnmekanik (touch först):** orden ligger som kort i en låda; barnet trycker på det ord som kommer först i alfabetet och ordet flyttar upp på hyllan. Ett tryck per ord, inget drag, inget dubbeltryck.
**Session:** 15 rundor i tre nivåer, cirka 5 minuter.
**Belöning:** stjärna per runda utan fel (max 15) och en färdig hylla i bokstavsordning; slutrutan säger "Du kan bokstavsordningen".
**Vad barnet lär:** alfabetet och alfabetisk ordning – första bokstaven räcker i nivå 1, andra bokstaven avgör i nivå 2, och å, ä, ö kommer efter z i nivå 3.
**Lgr22:** SV.1-3.1.7 "Alfabetet och alfabetisk ordning."
**Varför iPad:** hela spelet är fyra till nio stora tryckytor per runda, allt ryms på en skärm, alfabetet står kvar som referens högst upp och varje ord läses upp när barnet trycker på det.

## Nivåer
1. Tre ord, olika första bokstav (apa, bi, sol).
2. Tre ord, samma första bokstav – jämför andra bokstaven (bil, boll, burk).
3. Fyra ord med å, ä och ö (zebra, ål, äpple, örn).

## Testplan (mätbara krav)
- Spelbart med bara fingrar: alla tryckytor ≥ 44 px (korten ≥ 60 px), inget drag, ingen zoom.
- Allt ryms: `scrollHeight-innerHeight == 0` och `scrollWidth-innerWidth == 0` i 1024×768, 768×1024, 390×844 och 1440×900 efter att startskärmen stängts.
- Svensk text i barnets nivå: en rad i spelbilden ("Nivå 1 · Tryck på ordet som kommer först."), allt annat talas.
- Återkoppling + nytt försök: rätt ord flyttar upp direkt, fel ord studsar tillbaka med uppmaning, efter två fel pulserar rätt ord, ingen stjärna förlorad.
- Ingen inloggning, ingen reklam, inga länkar ut, inga uppgifter om barn.
- Korrekt fakta: `node verify.cjs` räknar om varje rundas ordning med `Intl.Collator('sv')` oberoende av appens egen sortering, kräver unika ord, rätt antal per nivå, samma första bokstav i nivå 2 och minst en svensk bokstav i nivå 3, samt att förklaringen nämner orden i rätt ordning och att varje replik har en mp3.

## Granskning innan bygge (egen hård genomgång – ingen andra agent tillgänglig i cron-körningen)
- (a) Spelar ett barn frivilligt fem minuter? Ja: 15 korta rundor med direkt ljud- och rörelseåterkoppling, "Nästa" direkt efter varje klar hylla.
- (b) Träffar det ett verkligt kunskapskrav? Ja, SV.1-3.1.7 är ett eget punkt i Lgr22 och alfabetisk ordning förhörs konkret (ordlista, register, bibliotek).
- (c) Teknisk risk: låg – ingen canvas, inga fysikmätningar, bara DOM-kort och en jämförelse med `Intl.Collator('sv')`. Risken är stavningsfällor i orden (å/ä/ö) och den är verifierad i verify.cjs.
