import fs from "node:fs";
import path from "node:path";
// Add a short, localized practical-guidance section to each translated tool page.
const root=process.cwd(),langs=["en","de","fr","es","it","pt","nl","tr"];
const aliases={"base64-encoder":{de:"base64-konverter"},"case-converter":{de:"gross-kleinschreibung"},"json-formatter":{de:"json-formatierer"},"word-counter":{de:"textzaehler"}};
const groups={
 code:["json-formatter","xml-formatter","html-formatter","javascript-formatter","css-minifier","base64-encoder","url-encoder","uuid-generator","yaml-to-json"],
 image:["image-compress","image-resize","image-cropper","grayscale-image","webp-converter","heic-to-jpg"],
 pdf:["jpg-to-pdf","pdf-merge","pdf-split","pdf-optimizer","pdf-rotator","pdf-to-jpg","sign-pdf"],
 text:["word-counter","case-converter","text-compare","sort-lines","remove-extra-spaces"],
 utility:["percentage-calculator","unit-converter","password-generator","qr-code-generator","audio-to-mp3"]
};
const copy={
 en:{
  code:["Practical tips","Keep an unchanged copy of your source data before making changes. Check the output against the original before using it in a project. Formatting or encoding changes representation; it does not guarantee that code is logically correct or secure."],
  image:["Tips for better image results","Start with a copy of the original image so you can compare the result. Check the final dimensions and visual quality at the size where you plan to use it. Strong compression or resizing can reduce detail."],
  pdf:["Tips for working with PDF files","Before exporting, double-check the selected pages, order and orientation. Open the finished file and review every page you plan to share or print. Keep a separate copy of the original document."],
  text:["Tips for cleaner text","Paste the text you actually intend to process and review the result before copying it elsewhere. Pay attention to line breaks, punctuation and spaces, especially when the text contains lists or code."],
  utility:["Tips for accurate results","Check the values and options you enter before running the tool. Where units or formats matter, use the exact format requested and compare the result with a simple example you can verify."]
 },
 de:{
  code:["Praktische Tipps","Bewahre vor Änderungen eine unveränderte Kopie deiner Quelldaten auf. Vergleiche das Ergebnis mit dem Original, bevor du es in einem Projekt verwendest. Formatierung oder Kodierung verändert die Darstellung, garantiert aber keine logisch korrekte oder sichere Programmierung."],
  image:["Tipps für bessere Bildergebnisse","Arbeite zunächst mit einer Kopie des Originalbildes, damit du das Ergebnis vergleichen kannst. Prüfe die endgültigen Abmessungen und die Bildqualität in der geplanten Verwendung. Starke Komprimierung oder Verkleinerung kann Details reduzieren."],
  pdf:["Tipps für die Arbeit mit PDF-Dateien","Kontrolliere vor dem Export die ausgewählten Seiten, ihre Reihenfolge und Ausrichtung. Öffne die fertige Datei und überprüfe alle Seiten, die du teilen oder drucken möchtest. Bewahre das Original separat auf."],
  text:["Tipps für saubere Texte","Füge den Text ein, den du tatsächlich bearbeiten möchtest, und kontrolliere das Ergebnis vor dem Kopieren. Achte besonders auf Zeilenumbrüche, Satzzeichen und Leerzeichen, wenn der Text Listen oder Code enthält."],
  utility:["Tipps für genaue Ergebnisse","Prüfe deine Eingaben und Einstellungen vor dem Start. Wenn Einheiten oder Formate wichtig sind, verwende genau das verlangte Format und vergleiche das Resultat mit einem einfachen Beispiel."]
 },
 fr:{
  code:["Conseils pratiques","Conservez une copie intacte des données sources avant toute modification. Comparez le résultat avec l’original avant de l’utiliser dans un projet. Le formatage ou l’encodage modifie la représentation, mais ne garantit pas que le code soit correct ou sûr."],
  image:["Conseils pour de meilleurs résultats","Commencez par une copie de l’image originale afin de pouvoir comparer le résultat. Vérifiez les dimensions finales et la qualité visuelle à la taille prévue. Une compression ou une réduction importante peut supprimer des détails."],
  pdf:["Conseils pour travailler avec des PDF","Avant l’exportation, vérifiez les pages sélectionnées, leur ordre et leur orientation. Ouvrez le fichier final et examinez chaque page à partager ou à imprimer. Conservez une copie séparée du document original."],
  text:["Conseils pour un texte plus propre","Collez le texte que vous souhaitez réellement traiter et vérifiez le résultat avant de le copier ailleurs. Faites attention aux retours à la ligne, à la ponctuation et aux espaces, notamment dans les listes ou le code."],
  utility:["Conseils pour des résultats précis","Vérifiez les valeurs et les options saisies avant de lancer l’outil. Lorsque les unités ou les formats comptent, utilisez exactement le format demandé et comparez le résultat à un exemple simple que vous pouvez vérifier."]
 },
 es:{
  code:["Consejos prácticos","Guarda una copia intacta de los datos originales antes de modificarlos. Compara el resultado con el original antes de utilizarlo en un proyecto. El formato o la codificación cambian la representación, pero no garantizan que el código sea correcto o seguro."],
  image:["Consejos para obtener mejores imágenes","Empieza con una copia de la imagen original para poder comparar el resultado. Comprueba las dimensiones finales y la calidad visual al tamaño en que la utilizarás. Una compresión o reducción intensa puede eliminar detalles."],
  pdf:["Consejos para trabajar con archivos PDF","Antes de exportar, comprueba las páginas seleccionadas, su orden y orientación. Abre el archivo final y revisa cada página que quieras compartir o imprimir. Conserva una copia independiente del documento original."],
  text:["Consejos para mejorar el texto","Pega el texto que realmente quieres procesar y revisa el resultado antes de copiarlo en otro lugar. Presta atención a los saltos de línea, la puntuación y los espacios, especialmente en listas o código."],
  utility:["Consejos para obtener resultados precisos","Comprueba los valores y las opciones introducidas antes de ejecutar la herramienta. Cuando importen las unidades o los formatos, utiliza exactamente el formato solicitado y compara el resultado con un ejemplo sencillo."]
 },
 it:{
  code:["Suggerimenti pratici","Conserva una copia invariata dei dati originali prima di modificarli. Confronta il risultato con l’originale prima di usarlo in un progetto. La formattazione o la codifica cambia la rappresentazione, ma non garantisce che il codice sia corretto o sicuro."],
  image:["Suggerimenti per immagini migliori","Inizia da una copia dell’immagine originale per poter confrontare il risultato. Controlla le dimensioni finali e la qualità visiva alla dimensione di utilizzo. Una compressione o un ridimensionamento eccessivi possono eliminare dettagli."],
  pdf:["Suggerimenti per lavorare con i PDF","Prima dell’esportazione, controlla le pagine selezionate, l’ordine e l’orientamento. Apri il file finale e verifica ogni pagina che intendi condividere o stampare. Conserva una copia separata del documento originale."],
  text:["Suggerimenti per testi più puliti","Incolla il testo che desideri davvero elaborare e controlla il risultato prima di copiarlo altrove. Presta attenzione a interruzioni di riga, punteggiatura e spazi, soprattutto quando il testo contiene elenchi o codice."],
  utility:["Suggerimenti per risultati accurati","Controlla i valori e le opzioni inserite prima di avviare lo strumento. Quando unità o formati sono importanti, usa esattamente il formato richiesto e confronta il risultato con un esempio semplice."]
 },
 pt:{
  code:["Dicas práticas","Guarde uma cópia intacta dos dados originais antes de fazer alterações. Compare o resultado com o original antes de o utilizar num projeto. A formatação ou codificação altera a representação, mas não garante que o código esteja correto ou seguro."],
  image:["Dicas para melhores resultados de imagem","Comece com uma cópia da imagem original para poder comparar o resultado. Verifique as dimensões finais e a qualidade visual no tamanho em que pretende utilizá-la. Uma compressão ou redução excessiva pode eliminar detalhes."],
  pdf:["Dicas para trabalhar com ficheiros PDF","Antes de exportar, confirme as páginas selecionadas, a ordem e a orientação. Abra o ficheiro final e reveja cada página que pretende partilhar ou imprimir. Guarde uma cópia separada do documento original."],
  text:["Dicas para um texto mais limpo","Cole o texto que pretende realmente processar e reveja o resultado antes de o copiar para outro local. Tenha atenção às quebras de linha, pontuação e espaços, sobretudo em listas ou código."],
  utility:["Dicas para resultados precisos","Verifique os valores e as opções introduzidos antes de executar a ferramenta. Quando as unidades ou os formatos forem importantes, utilize exatamente o formato pedido e compare o resultado com um exemplo simples."]
 },
 nl:{
  code:["Praktische tips","Bewaar een ongewijzigde kopie van je brongegevens voordat je aanpassingen maakt. Vergelijk het resultaat met het origineel voordat je het in een project gebruikt. Opmaak of codering verandert de weergave, maar garandeert niet dat code logisch correct of veilig is."],
  image:["Tips voor betere afbeeldingsresultaten","Begin met een kopie van de originele afbeelding, zodat je het resultaat kunt vergelijken. Controleer de uiteindelijke afmetingen en beeldkwaliteit op het formaat waarin je de afbeelding wilt gebruiken. Sterke compressie of verkleining kan details verminderen."],
  pdf:["Tips voor het werken met PDF-bestanden","Controleer vóór het exporteren de geselecteerde pagina’s, de volgorde en de stand. Open het eindbestand en bekijk elke pagina die je wilt delen of afdrukken. Bewaar een aparte kopie van het originele document."],
  text:["Tips voor schonere tekst","Plak de tekst die je daadwerkelijk wilt verwerken en controleer het resultaat voordat je het ergens anders kopieert. Let vooral op regeleinden, leestekens en spaties bij lijsten of code."],
  utility:["Tips voor nauwkeurige resultaten","Controleer de ingevoerde waarden en opties voordat je de tool start. Gebruik bij belangrijke eenheden of formaten precies de gevraagde notatie en vergelijk de uitkomst met een eenvoudig controlevoorbeeld."]
 },
 tr:{
  code:["Pratik ipuçları","Değişiklik yapmadan önce kaynak verilerinizin değiştirilmemiş bir kopyasını saklayın. Sonucu bir projede kullanmadan önce orijinaliyle karşılaştırın. Biçimlendirme veya kodlama gösterimi değiştirir; kodun mantıksal olarak doğru ya da güvenli olduğunu garanti etmez."],
  image:["Daha iyi görsel sonuçları için ipuçları","Sonucu karşılaştırabilmek için orijinal görselin bir kopyasıyla başlayın. Son boyutları ve görsel kaliteyi kullanacağınız ölçekte kontrol edin. Yoğun sıkıştırma veya küçültme ayrıntı kaybına neden olabilir."],
  pdf:["PDF dosyalarıyla çalışmak için ipuçları","Dışa aktarmadan önce seçilen sayfaları, sıralamayı ve yönü kontrol edin. Son dosyayı açıp paylaşacağınız veya yazdıracağınız her sayfayı inceleyin. Orijinal belgenin ayrı bir kopyasını saklayın."],
  text:["Daha temiz metin için ipuçları","Gerçekten işlemek istediğiniz metni yapıştırın ve başka bir yere kopyalamadan önce sonucu inceleyin. Özellikle listelerde veya kodlarda satır sonlarına, noktalama işaretlerine ve boşluklara dikkat edin."],
  utility:["Doğru sonuçlar için ipuçları","Aracı çalıştırmadan önce girdiğiniz değerleri ve seçenekleri kontrol edin. Birimler veya biçimler önemliyse istenen gösterimi aynen kullanın ve sonucu doğrulayabileceğiniz basit bir örnekle karşılaştırın."]
 }
};
const category={};for(const [key,slugs] of Object.entries(groups))for(const slug of slugs)category[slug]=key;
let changed=0,missing=[];
for(const lang of langs){
 const dir=path.join(root,lang);
 for(const enSlug of Object.keys(category)){
  const slug=aliases[enSlug]?.[lang]??enSlug,file=path.join(dir,slug,"index.html");
  if(!fs.existsSync(file)){missing.push(lang+"/"+slug);continue;}
  let html=fs.readFileSync(file,"utf8");
  if(html.includes('class="toolora-guidance"'))continue;
  const h1match=html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const h1=(h1match?h1match[1]:"").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();
  const [heading,body]=copy[lang][category[enSlug]];
  const section='<section class="toolora-guidance"><h2>'+heading+'</h2><p><strong>'+h1+':</strong> '+body+'</p></section>';
  if(html.includes("</main>")){html=html.replace("</main>",section+"</main>");fs.writeFileSync(file,html);changed++;}
 }
}
console.log(JSON.stringify({localizedGuidanceSectionsAdded:changed,missingPages:missing},null,2));
