const uk2Materials = Object.fromEntries(lines(`
gloves | Reinigungshandschuhe | Перчатки для уборки | gloves
goggles | Schutzbrille | Защитные очки | goggles
boots | Sicherheitsschuhe | Защитная обувь | boots
rubber | Sicherheitsschuhe oder Gummistiefel | Защитная обувь или резиновые сапоги | boots
sign | Warntafel | Предупреждающая табличка | signal
dust | Feucht- oder Staubwischgerät | Швабра для удаления пыли | mop
textile | Waschbare Feuchtwischtextilien oder Einwegtücher | Моющиеся насадки или одноразовые салфетки | cloth
sweep | Kehrgarnitur | Щётка с совком | dustpan
wet | Nasswischgerät | Швабра для мокрой уборки | mop
mop | Flach- oder Fransenmopp | Плоский или верёвочный моп | cloth
flat | Flachmopp | Плоский моп | cloth
double | Doppelfahreimer mit Mopp-Presse | Двойное ведро на колёсах с отжимом | bucket
press | Fahreimer mit Mopp-Presse | Ведро на колёсах с отжимом | bucket
dose | Dosierbecher | Мерный стакан | measure
cloth | Mikrofasertuch für die Gerätereinigung | Микрофибра для очистки оборудования | cloth
mat | Wasserfeste Unterlage für das Depo | Водонепроницаемая подложка под инвентарь | cloth
single | Einscheibenmaschine mit Wassertank | Однодисковая машина с баком | disc
spraydisc | Zweistufige Einscheibenmaschine mit Sprayvorrichtung | Двухскоростная однодисковая машина с распылителем | disc
driver | Führungsteller für Pad oder Bürste | Держатель пада или щётки | pad
driverpad | Führungsteller mit geeignetem Pad | Держатель с подходящим падом | driver
pad | Pad für das Randreinigungsgerät | Пад для приспособления для очистки краёв | pad
spraydriver | Flacher und gefederter Führungsteller | Плоский и подпружиненный держатели пада | pad
pads | Passende Pads oder Scheuerbürsten | Подходящие пады или щётки для чистки | pad
spraypads | Rotes und weisses Pad | Красный и белый пады | pad
edge | Randreinigungsgerät mit passendem Pad | Ручной держатель пада для краёв | mop
dryvac | Trockensauger, bei Bedarf mit Ritzendüse | Пылесос для сухой уборки, при необходимости со щелевой насадкой | vac
brushvac | Bürstsauger | Пылесос с вращающейся щёткой | vac
wetvac | Nasssauger mit passendem Zubehör | Водосос с подходящими насадками | vac
scrub | Scheuersaugmaschine | Поломоечная машина со всасыванием | scrub
fill | Füllschlauch | Наливной шланг | hose
scraper | Klinge und Kältespray | Скребок с лезвием и охлаждающий спрей | scraper
fi | FI-Schutzschalter | Устройство защитного отключения | rcd
blue | Blaues Mikrofasertuch oder Spiegeltuch | Синяя микрофибра или салфетка для зеркал | cloth
blueskirting | Blaues Mikrofasertuch für Sockelleisten | Синяя микрофибра для плинтусов | blue
yellow | Gelbes Mikrofasertuch | Жёлтая микрофибра | cloth
red | Rotes Mikrofasertuch für den Fäkalbereich | Красная микрофибра для унитазов и писсуаров | cloth
wetproduct | Reinigungs- oder Wischpflegeprodukt, bei Bedarf Desinfektionsreiniger | Средство для мытья или ухода за полом, при необходимости дезинфицирующее | bottle
basic | Geeigneter Grundreiniger | Подходящее средство для глубокой очистки | bottle
floorproduct | Wischpflege oder Duftreiniger für die Zwischenreinigung; geeigneter alkalischer oder saurer Grundreiniger für die Grundreinigung | Средство для промежуточной уборки или подходящий щелочной либо кислотный состав для глубокой очистки | bottle
emulsion | Sprayemulsion | Эмульсия для спрей-очистки | spray
bag | Abfallsack oder Beutel zur Aufbewahrung | Мешок для мусора или пакет для хранения | bag
coat | Anstreichgerät mit Vlies | Аппликатор с нетканой насадкой для нанесения покрытия | mop
pour | Giesskanne oder Dosierbecher | Лейка или мерный стакан | dose
coating | Beschichtungsmittel | Защитный состав для пола | bottle
cart | Reinigungswagen | Уборочная тележка | scrub
supplies | Verbrauchsmaterial: Abfallsäcke, Handpapier, Handseife und bei WC-Anlagen WC-Papier und Hygienebeutel | Расходники: мешки, бумажные полотенца, мыло, для туалетов также туалетная бумага и гигиенические пакеты | supplies
glass | Glasreiniger in der Sprühflasche | Средство для стекла в распылителе | spray
surface | Oberflächenreiniger | Средство для очистки поверхностей | bottle
sanitary | Sanitär-Unterhaltsreiniger | Средство для регулярной уборки сантехники | bottle
sanbasic | Sanitärgrundreiniger | Средство для глубокой очистки сантехники | bottle
alkali | Alkalischer Reiniger bzw. Grundreiniger | Щелочное средство, в том числе для глубокой очистки | bottle
foamprod | Schäumender alkalischer oder saurer Reiniger nach Bedarf | Пенящийся щелочной или кислотный состав по задаче | bottle
wc | WC-Reiniger in der Knickhalsflasche | Средство для унитаза во флаконе с изогнутым носиком | bottle
ladder | Geeignete Leiter, bei Bedarf Rollgerüst oder Hubarbeitsbühne | Подходящая лестница, при необходимости передвижные подмости или подъёмник | ladder
stepladder | Bockleiter | Стремянка | ladder
overflow | Bürste für den Überlauf | Щётка для переливного отверстия | brush
aerator | Mischdüsenschlüssel | Ключ для аэратора смесителя | toolbox
bucket | Eimer | Ведро | bucket
yellowbucket | Gelber Wassereimer | Жёлтое ведро для воды | bucket
colorsponge | Padschwämme gemäss Farbtrennsystem | Губки с падом по цветовой системе | pad
whitesponge | Kombi- oder Padschwamm mit weissem Pad | Губка с белым падом | pad
watersqueegee | Wasserschieber | Сгон для воды с пола | squeegee
showerkey | Schlüssel für Brauseköpfe, falls benötigt | Ключ для душевых леек при необходимости | toolbox
handpad | Handreinigungsgerät mit Pad | Ручной держатель с падом | pad
driverbit | Schraubenzieher | Отвёртка | toolbox
foam | Schaumkanone oder Schaumpistole mit Zubehör | Пеногенератор или пенный пистолет с оснасткой | spray
cover | Abdeckmaterial | Защитный укрывной материал | cloth
windowbucket | Fenstereimer, bei Bedarf mit Siebeinsatz | Ведро для мойки окон, при необходимости с сеткой | bucket
windowcloth | Mikrofaser- und Fenstertücher | Микрофибра и салфетки для окон | cloth
washer | Einwaschgerät | Шубка для нанесения раствора на стекло | mop
squeegee | Fensterwischer / Abziehgerät | Стекольный сгон | squeegee
glassscraper | Glasschaber | Скребок для стекла | scraper
pole | Teleskopstange | Телескопическая штанга | foldingrule
washbrush | Waschbürste mit Schlauch und Wasseranschluss | Моечная щётка со шлангом | hose
stainkit | Fleckenapotheke mit Fleckentabelle und passenden Produkten | Набор пятновыводителей с таблицей пятен | boxes
whitecloth | Weisse saugfähige Tücher oder Papiertücher | Белые впитывающие салфетки или бумажные полотенца | cloth
spatula | Stumpfer Kunststoffspachtel | Тупой пластиковый шпатель | scraper
handbrush | Weiche Handbürste | Мягкая ручная щётка | brush
pilebrush | Teppichflorbürste | Щётка для ворса ковра | brush
sprayer | Handsprühflasche | Ручной распылитель | spray
lance | Sprühgerät mit Sprühlanze | Распылитель со штангой | spray
carpetproduct | Teppichwaschmittel für die gewählte Methode | Средство для ковра, подходящее для выбранного метода | bottle
shampoobrush | Nass-Shampoonierbürste | Щётка для влажного шампунирования | pad
testcarpet | Einlaufteppich | Кусок ковра для предварительного вспенивания | carpet
shampoo | Teppichshampoo und bei Bedarf Entschäumer | Шампунь для ковров и при необходимости пеногаситель | bottle
extractor | Sprühextraktionsgerät mit Zubehör | Моющий экстрактор с насадками | vac
`).map(([id,de,ru,art])=>[id,{id,de,ru,art}]));


function uk2Topic({n,title,ru:translation,pages,art,goal,materials,key,check}) {
  const [start,workflow,depo,important,end]=pages;
  const [question,answer,wrong1,wrong2]=lines(check);
  const depot=materials.split(' ').map(id=>uk2Materials[id]);
  return {
    id:'uek2-'+n, course:2, n, title, ru:translation, competence:'b6', pages:[start,end],
    workflowPage:workflow, depoPage:depo, importantPage:important, art,
    desc:pair(goal)[0], goal:pair(goal),
    depot:depot.map(({de,ru})=>[de,ru]), depotArt:depot.map(item=>uk2Equipment[item.id]?item.id:item.art),
    groups:[uk2Workflows[n]],
    knowledge:[answer], important:lines(key), checks:[question],
    quiz:{q:question[0],ru:question[1],answers:[answer,wrong1,wrong2],why:answer}
  };
}


const uk2Topics = [
uk2Topic({n:'01',title:'Feucht- oder Staubwischen',ru:'Удаление пыли сухим или слегка влажным способом',pages:[1,2,3,3,4],art:'mop',
goal:'Losen Feinschmutz mit einem Staubbindetuch aufnehmen. | Убрать мелкую рыхлую грязь пылесвязывающей салфеткой.',
materials:'boots gloves dust textile sweep sign',
key:`Stiel auf Schulter- oder Kinnhöhe einstellen und aufrecht arbeiten. | Настроить рукоятку по высоте плеча или подбородка и держать спину прямо.
Die lange Geräteseite zum Schmutz führen und den Wischer am Boden halten. | Вести швабру длинной стороной к грязи и не отрывать от пола.`,
check:`Wie führst du das Wischgerät? | Как вести швабру?
Lange Seite voran, mit Bodenkontakt. | Длинной стороной вперёд, не отрывая от пола.
Mit der schmalen Seite voran. | Узкой стороной вперёд.
Nach jeder Pendelbewegung anheben. | Поднимать после каждого движения.`}),
uk2Topic({n:'02',title:'Nasswischen',ru:'Мокрая уборка пола',pages:[5,6,7,7,8],art:'bucket',
goal:'Leicht haftenden Schmutz mit einem Nasswischgerät entfernen. | Удалить слабо приставшую грязь шваброй для мокрой уборки.',
materials:'gloves goggles boots sign dust textile sweep wet mop double dose cloth wetproduct mat',
key:`Bei wasserempfindlichem Belag möglichst wenig Wasser aufbringen. | На чувствительном к воде покрытии использовать минимум воды.
Gereinigte Flächen bis zur Trocknung freihalten. | Не допускать прохода по полу до высыхания.`,
check:`Was passiert vor dem Nasswischen? | Что сделать перед мокрой уборкой?
Grobschmutz aufnehmen und staubwischen. | Убрать крупный мусор и удалить пыль.
Die gesamte Fläche grosszügig fluten. | Обильно залить весь пол водой.
Zuerst die freie Fläche nasswischen. | Сразу вымыть свободную площадь.`}),
uk2Topic({n:'03',title:'Sprayreinigung, Zwischenreinigung',ru:'Спрей-очистка, промежуточная уборка',pages:[9,11,12,13,14],art:'spray',
goal:'Gehspuren punktuell oder eine glatte Bodenfläche vollständig sprayreinigen und polieren. | Удалить следы прохода локально или обработать и отполировать всю гладкую поверхность.',
materials:'gloves goggles boots spraydisc spraydriver spraypads dust dryvac textile sweep edge blue cloth sign bag dose mat emulsion',
key:`Teilspray behandelt Gehspuren; Vollspray behandelt die gesamte Fläche. | Teilspray обрабатывает следы прохода, Vollspray — всю площадь.
Maschine nach Einweisung verwenden, Deichsel auf Hüfthöhe einstellen und schmutzige Pads wenden oder wechseln. | Работать после инструктажа, настроить рукоятку на высоту бедра, загрязнённые пады переворачивать или менять.`,
check:`Welche Kombination dient zum Polieren auf High-Speed? | Какая оснастка нужна для полировки на высокой скорости?
Gefederter Führungsteller und weisses Pad. | Подпружиненный держатель и белый пад.
Flacher Führungsteller und rotes Pad. | Плоский держатель и красный пад.
Scheuerbürste ohne Führungsteller. | Щётка для чистки без держателя.`}),
uk2Topic({n:'04',title:'Zwischen- und Grundreinigung mit der Scheuersaugmaschine',ru:'Промежуточная и глубокая уборка поломоечной машиной',pages:[15,17,18,19,20],art:'scrub',
goal:'Wasserfeste Böden direkt oder indirekt mit der Scheuersaugmaschine reinigen. | Очистить водостойкий пол поломоечной машиной прямым или непрямым методом.',
materials:'gloves goggles boots scrub pads sign dust textile sweep double wet flat scraper fill dose cloth edge floorproduct mat',
key:`Flur von beiden Seiten signalisieren. | Выставить предупреждающие таблички с обеих сторон коридора.
Nur für Maschine und Belag geeignete Produkte verwenden; keine lösemittelhaltigen Mittel einsetzen. | Использовать только средства, подходящие машине и покрытию, без растворителей.`,
check:`Was kennzeichnet die direkte Methode? | Чем отличается прямой метод?
Scheuern und Absaugen im selben Durchgang. | Чистка и всасывание за один проход.
Einwirken lassen und erst im zweiten Durchgang absaugen. | Выдержка и всасывание только вторым проходом.
Nur saugen, ohne Bürste oder Pad. | Только всасывание, без щётки или пада.`}),
uk2Topic({n:'05',title:'Grundreinigung mit der Einscheibenmaschine',ru:'Глубокая уборка однодисковой машиной',pages:[21,23,24,25,26],art:'disc',
goal:'Haftenden Schmutz und alte Pflegeschichten von wasserfesten Böden entfernen. | Удалить стойкую грязь и старые защитные слои с водостойкого пола.',
materials:'gloves goggles boots blueskirting cloth mat dust textile sweep sign fi dose press wet mop edge pad wetvac single driverpad basic',
key:`Pad und Reinigungsmittel auf den Belag abstimmen. | Подобрать пад и средство под покрытие.
Beim Nasssaugen keine lösemittelhaltigen Reinigungsprodukte verwenden. | При работе с водососом не применять средства с растворителями.`,
check:`Woran erkennst du das Ende des Spülens? | Когда можно закончить промывку?
Die Fläche weist keine Reinigungsrückstände mehr auf. | На поверхности не осталось следов средства.
Die Schmutzflotte wurde einmal abgesaugt. | Грязный раствор собран один раз.
Die Reinigungslösung ist eingetrocknet. | Чистящий раствор высох.`}),
uk2Topic({n:'06',title:'Beschichten von wasserbeständigen Hartbelägen',ru:'Нанесение защитного покрытия на водостойкий пол',pages:[27,29,30,29,31],art:'coat',
goal:'Auf einem trockenen Hartbelag eine gleichmässige Schutzschicht auftragen. | Равномерно нанести защитный слой на сухой твёрдый пол.',
materials:'gloves goggles boots pour bag sign coat mat cloth coating',
key:`Nur die letzte Lage bis zum Rand ziehen; Wände und Sockel vor Spritzern schützen. | Только последний слой доводить до краёв. Защищать стены и плинтусы от брызг.
Beim Abheben den Druck auf das Anstreichgerät allmählich reduzieren. | При подъёме аппликатора постепенно уменьшать нажим.`,
check:`Wann wird bis an die Ränder beschichtet? | Когда состав наносят до краёв?
Bei der letzten Lage. | При нанесении последнего слоя.
Bei jeder Lage. | При нанесении каждого слоя.
Vor der Grundreinigung. | Перед глубокой уборкой.`}),
uk2Topic({n:'07',title:'Zimmer, Unterhaltsreinigung',ru:'Регулярная уборка помещения',pages:[33,34,35,36,37],art:'room',
goal:'Ein Zimmer im laufenden Betrieb reinigen und Verbrauchsmaterial auffüllen. | Выполнить регулярную уборку помещения и пополнить расходники.',
materials:'gloves goggles boots sign cart supplies blue yellow sweep dust textile dose cloth glass surface sanitary stepladder',
key:`Reinigungstextilien nach Einsatzbereich trennen. | Разделять салфетки по зонам применения.
Verbrauchsmaterial und den Raumzustand am Schluss prüfen. | В конце проверить расходники и состояние помещения.`,
check:`Welche Kontrolle gehört an den Schluss? | Что проверяют в конце?
Den ganzen Raum prüfen, Fenster schliessen und Licht löschen. | Осмотреть комнату, закрыть окна и выключить свет.
Nur den Abfalleimer prüfen. | Проверить только мусорное ведро.
Die Fenster grundsätzlich offen lassen. | Всегда оставлять окна открытыми.`}),
uk2Topic({n:'08',title:'Zimmer, Grundreinigung',ru:'Глубокая уборка помещения',pages:[39,41,42,43,44],art:'cart',
goal:'Ein Zimmer gründlich reinigen, einschliesslich Einbauten, Fenster und Boden. | Глубоко очистить помещение, включая оборудование, окна и пол.',
materials:'gloves goggles boots sign cart mat supplies blue yellow dust textile overflow aerator sweep dose ladder bucket cloth colorsponge washer squeegee glass surface alkali sanbasic',
key:`Bodenbelag zuerst bestimmen; Fenster nach der Methode Fensterreinigung bearbeiten. | Сначала определить покрытие пола, окна мыть по соответствующей методике.
Bei Elektrogeräten in nasser Umgebung die Vorgaben zum FI-Schutz beachten. | При работе с электроприборами во влажной среде учитывать требования к защитному отключению.`,
check:`Wovon hängt die Grundreinigung des Bodens ab? | От чего зависит способ глубокой уборки пола?
Von der Art des Bodenbelags. | От типа напольного покрытия.
Von der Farbe der Wände. | От цвета стен.
Nur vom verfügbaren Zeitfenster. | Только от отведённого времени.`}),


uk2Topic({n:'09',title:'Duschanlagen, Unterhaltsreinigung',ru:'Регулярная уборка душевых',pages:[45,46,47,47,48],art:'shower',
goal:'Duschen im laufenden Betrieb reinigen und Restwasser entfernen. | Выполнить регулярную уборку душевых и удалить остатки воды.',
materials:'gloves goggles rubber sign dose watersqueegee yellowbucket yellow mat whitesponge edge sanitary',
key:`Fugen, Abläufe und Armaturen bei der Schlusskontrolle mitprüfen. | На итоговом осмотре проверить швы, сливы и арматуру.
Reinigungslösung für den vorhandenen Belag und die Verschmutzung auswählen. | Выбирать средство по покрытию и виду загрязнения.`,
check:`In welcher Richtung werden die Wände vorgenässt? | В каком направлении предварительно смачивают стены?
Von unten nach oben. | Снизу вверх.
Von oben nach unten. | Сверху вниз.
Nur entlang der Decke. | Только вдоль потолка.`}),
uk2Topic({n:'10',title:'Duschanlagen, Zwischenreinigung',ru:'Промежуточная уборка душевых',pages:[49,51,52,51,53],art:'foam',
goal:'Duschen mit Schaum reinigen und Brause sowie Ablauf separat bearbeiten. | Очистить душевые пеной и отдельно обработать лейки и слив.',
materials:'gloves goggles rubber sign dose watersqueegee yellowbucket yellow cloth mat whitesponge edge showerkey foam driverbit sanitary foamprod',
key:`Fugen auf Verfärbungen, Pilzbefall und Risse kontrollieren. | Проверить швы на потемнение, грибок и трещины.
Reinigungsprodukte nach Vorgaben einsetzen und nicht erhitzen. | Применять средства по инструкции и не нагревать их.`,
check:`Wie wird der Schaum abgespült? | Как смывают пену?
Mit klarem Wasser von oben nach unten. | Чистой водой сверху вниз.
Von unten nach oben mit neuer Reinigungslösung. | Снизу вверх новым раствором.
Erst nach vollständigem Eintrocknen. | Только после полного высыхания.`}),
uk2Topic({n:'11',title:'Duschanlagen, Grundreinigung',ru:'Глубокая уборка душевых',pages:[55,57,58,57,59],art:'showerdeep',
goal:'Organische Verschmutzung und Kalk in getrennten Reinigungsdurchgängen entfernen. | Удалить органическую грязь и известковый налёт отдельными проходами.',
materials:'gloves goggles rubber sign dose watersqueegee yellowbucket yellow cloth mat whitesponge edge showerkey handpad foam single driver pads driverbit fi sanbasic foamprod',
key:`Alkalische und saure Produkte getrennt anwenden und dazwischen gründlich mit Wasser spülen. | Щелочные и кислотные средства применять раздельно, тщательно промывая водой между этапами.
Elektrogeräte im Nassbereich nur nach Einweisung und mit dem vorgesehenen FI-Schutz verwenden. | Использовать электрооборудование во влажной зоне после инструктажа и с предусмотренной защитой.`,
check:`Was liegt zwischen alkalischem und saurem Durchgang? | Что делают между щелочным и кислотным этапами?
Gründlich mit klarem Wasser spülen. | Тщательно промывают чистой водой.
Beide Mittel in einem Eimer mischen. | Смешивают оба средства в ведре.
Den sauren Reiniger auf den alkalischen Schaum geben. | Наносят кислотное средство поверх щелочной пены.`}),
uk2Topic({n:'12',title:'WC-Anlagen, Unterhaltsreinigung',ru:'Регулярная уборка туалетов',pages:[61,63,64,63,65],art:'toilet',
goal:'WC-Anlagen hygienisch reinigen und Verbrauchsmaterial nachfüllen. | Гигиенически очистить туалеты и пополнить расходники.',
materials:'gloves goggles boots cart sign supplies dust textile sweep dose double wet flat red yellow blue mat wc glass',
key:`Blau für Spiegel, Gelb für Armaturen und Rot für den Fäkalbereich getrennt halten. | Не смешивать салфетки: синяя для зеркал, жёлтая для арматуры, красная для зоны унитаза.
Schäden oder ungewöhnlich starke Verschmutzung der vorgesetzten Person melden. | О повреждениях и необычно сильном загрязнении сообщать руководителю.`,
check:`Welche Farbe ist für den Fäkalbereich vorgesehen? | Какой цвет предназначен для зоны унитаза?
Rot. | Красный.
Blau. | Синий.
Gelb. | Жёлтый.`}),
uk2Topic({n:'13',title:'WC-Anlagen, Zwischenreinigung',ru:'Промежуточная уборка туалетов',pages:[67,69,70,71,72],art:'toiletbrush',
goal:'WC-Anlagen intensiver reinigen, einschliesslich Mischdüsen und mechanischer Bodenreinigung. | Тщательнее очистить туалеты, включая аэраторы и механическую очистку пола.',
materials:'gloves goggles boots cart sign mat supplies sweep dust textile dose double wet flat red yellow blue colorsponge edge wetvac aerator overflow wc alkali glass',
key:`Farbtrennung einhalten und die Reinigungslösung für Nasssauger geeignet wählen. | Соблюдать цветовую систему и подбирать средство, подходящее для водососа.
Schäden, Defekte und starke Verschmutzung bei der Raumkontrolle melden. | Сообщать о повреждениях, неисправностях и сильном загрязнении.`,
check:`Was unterscheidet die Bodenreinigung von der WC-Unterhaltsreinigung? | Чем отличается уборка пола от регулярной уборки туалетов?
Der Boden wird nass gescheuert und abgesaugt. | Пол чистят влажным способом и собирают воду водососом.
Der Boden wird lediglich staubgewischt. | С пола только удаляют пыль.
Der Boden wird vor dem Staubwischen beschichtet. | Перед удалением пыли на пол наносят защитное покрытие.`}),
uk2Topic({n:'14',title:'WC-Anlagen, Grundreinigung',ru:'Глубокая уборка туалетов',pages:[73,75,76,77,78],art:'toiletdeep',
goal:'WC-Anlagen von den abnehmbaren Einbauten bis zum Boden gründlich reinigen. | Глубоко очистить туалеты, включая съёмные детали, стены и пол.',
materials:'gloves goggles boots cart sign mat supplies sweep dust textile dose double wet flat red yellow blue colorsponge edge aerator wetvac single driver pads overflow wc sanbasic glass alkali',
key:`Farbtrennung und Schutzmassnahmen für den Nassbereich einhalten; Nasssauger ohne lösemittelhaltige Mittel betreiben. | Соблюдать цветовую систему и меры защиты для влажной зоны. Не использовать в водососе средства с растворителями.
Nach der Montage sowohl Funktion als auch Sauberkeit kontrollieren. | После сборки проверить и работу оборудования, и чистоту.`,
check:`Was folgt nach dem ersten Absaugen der Schmutzflotte am Boden? | Что следует после первого сбора грязного раствора с пола?
Mit klarem Wasser nachspülen und erneut absaugen. | Промыть чистой водой и снова собрать воду.
Den Boden sofort freigeben. | Сразу открыть проход.
Schmutzflotte auf der Fläche trocknen lassen. | Дать грязному раствору высохнуть на полу.`}),


uk2Topic({n:'15',title:'Fensterreinigung',ru:'Мойка окон',pages:[79,80,81,82,83],art:'window',
goal:'Rahmen, Glas und Fenstersims systematisch reinigen und trocken nacharbeiten. | Последовательно вымыть раму, стекло и подоконник и протереть насухо.',
materials:'gloves goggles boots cover windowbucket whitesponge windowcloth cloth washer squeegee glassscraper ladder dryvac sign dose pole glass',
key:`Brüstung, Mobiliar und Boden vor Spritzern und Schäden schützen. | Защитить подоконную зону, мебель и пол от брызг и повреждений.
Klingen und Pads können Glas zerkratzen. Geeignete Werkzeuge verwenden und Sicherheitsvorgaben bei Arbeiten in der Höhe beachten. | Лезвия и пады могут поцарапать стекло. Использовать подходящий инвентарь и соблюдать требования безопасности при работе на высоте.`,
check:`Was trocknest du vor dem Abziehen vor? | Что подсушивают перед использованием сгона?
Die seitlichen und oberen Ränder. | Боковые и верхний края.
Die gesamte nasse Glasfläche. | Всю влажную поверхность стекла.
Nur die Bodenfläche. | Только пол.`}),
uk2Topic({n:'16',title:'Storenreinigung',ru:'Мойка наружных жалюзи',pages:[85,86,87,88,89],art:'blinds',
goal:'Führungsschienen und geöffnete Storenlamellen schonend reinigen. | Бережно очистить направляющие и открытые ламели жалюзи.',
materials:'gloves goggles boots windowbucket whitesponge windowcloth washbrush washer ladder sign cloth dose cover glass surface alkali pole',
key:`Wetter und sichere Zugangsmöglichkeit vor Arbeitsbeginn prüfen. | До начала работ оценить погоду и возможность безопасного доступа.
Storen vor den Fenstern reinigen; empfindliche Lamellen schonend und nass in nass bearbeiten. | Сначала вымыть жалюзи, затем окна. Обрабатывать ламели бережно, не давая участкам высохнуть.`,
check:`Was wird zuerst gereinigt, wenn beides im Auftrag steht? | Что моют первым, если в задании есть оба пункта?
Die Storen, danach die Fenster. | Сначала жалюзи, затем окна.
Die Fenster, danach die Storen. | Сначала окна, затем жалюзи.
Immer nur die Fenster. | Всегда только окна.`}),
uk2Topic({n:'17',title:'Entflecken mit der Tupfmethode',ru:'Удаление пятен промакиванием',pages:[91,92,93,94,95],art:'spot',
goal:'Flecken von Textilbelägen durch Tupfen entfernen. | Удалить пятна с текстильного покрытия промакиванием.',
materials:'gloves goggles boots brushvac whitecloth sign cloth spatula stainkit handbrush',
key:`Tupfen statt reiben. Bei Farbe auf dem weissen Prüftuch das Mittel nicht weiterverwenden. | Промакивать без трения. При переносе краски на белую салфетку прекратить применение средства.
Kältespray nur nach Produktanleitung verwenden; Gefahr von Kälteverletzungen. | Использовать охлаждающий спрей по инструкции, учитывая риск холодового ожога.`,
check:`In welche Richtung wird ein grosser Fleck getupft? | В каком направлении промакивают большое пятно?
Vom Rand zur Mitte. | От края к центру.
Von der Mitte nach aussen. | От центра к краям.
Quer mit kräftigem Reiben. | Поперёк с сильным трением.`}),
uk2Topic({n:'18',title:'Entflecken mit der Spülmethode',ru:'Удаление пятен промыванием',pages:[97,99,100,99,101],art:'rinse',
goal:'Punktuelle Flecken auf wasserunempfindlichem Textilbelag spülen und absaugen. | Промыть локальные пятна на нечувствительном к воде текстильном покрытии и собрать раствор.',
materials:'gloves goggles boots sign brushvac wetvac sprayer dose handbrush pilebrush whitecloth cloth carpetproduct',
key:`Nur wasserunempfindlichen Textilbelag und wässrige Produkte für diese Methode wählen. | Метод подходит для нечувствительного к воде текстиля и водных средств.
Für Arbeiten mit Nasssauger elektrische Schutzvorgaben beachten und keine lösemittelhaltigen Mittel verwenden. | Соблюдать меры электробезопасности при работе с водососом и не применять средства с растворителями.`,
check:`Wozu dient der Wasserring? | Зачем смачивают кольцо вокруг пятна?
Er begrenzt die Ausbreitung des Flecks. | Он ограничивает распространение пятна.
Er ersetzt die Farbechtheitsprüfung. | Он заменяет проверку стойкости цвета.
Er macht jeden Teppich wasserfest. | Он делает любой ковёр водостойким.`}),
uk2Topic({n:'19',title:'Nass-Shampoonieren, Zwischenreinigung',ru:'Влажное шампунирование, промежуточная уборка',pages:[103,105,106,105,107],art:'shampoo',
goal:'Wasserunempfindlichen Textilbelag mit Shampoo bearbeiten und nass absaugen. | Обработать нечувствительное к воде текстильное покрытие шампунем и собрать влагу водососом.',
materials:'gloves goggles boots brushvac stainkit single shampoobrush pilebrush testcarpet bucket wetvac mat sign fi dose cloth shampoo',
key:`Belag und Untergrund müssen wasserunempfindlich sein. Farbechtheit vorher prüfen. | Покрытие и основание должны быть нечувствительными к воде. Заранее проверить стойкость цвета.
Die Kursunterlage nennt je nach Belag etwa 8–24 Stunden Trocknungszeit. | В пособии указано около 8–24 часов сушки в зависимости от покрытия.`,
check:`Wozu dient der Einlaufteppich? | Для чего нужен Einlaufteppich?
Die Bürste wird vor dem Start auf der eigentlichen Fläche eingeschäumt. | На отдельном куске ковра вспенивают щётку перед обработкой основной площади.
Auf ihm wird das Schmutzwasser gesammelt. | На нём собирают грязную воду.
Er dient zur Kontrolle des FI-Schalters. | На нём проверяют устройство защитного отключения.`}),
uk2Topic({n:'20',title:'Sprühextrahieren, Grundreinigung',ru:'Спрей-экстракция, глубокая уборка',pages:[109,111,112,111,113],art:'extract',
goal:'Geeigneten Textilbelag grundreinigen und die Schmutzlösung mit dem Extraktionsgerät aufnehmen. | Глубоко очистить подходящее текстильное покрытие и собрать грязный раствор экстрактором.',
materials:'gloves goggles boots sign brushvac stainkit extractor lance pilebrush bucket mat dose cloth fi carpetproduct',
key:`Wasserbeständigkeit und Farbechtheit vorab an verdeckter Stelle prüfen. | Заранее проверить водостойкость и стойкость цвета на незаметном участке.
Nur geeignete Mittel verwenden und den Boden bis zur vollständigen Trocknung freihalten. | Использовать подходящее средство и не открывать проход до полного высыхания.`,
check:`Was darf während der Einwirkzeit nicht passieren? | Чего нельзя допускать во время выдержки раствора?
Die aufgesprühte Lösung darf nicht eintrocknen. | Нанесённый раствор не должен высыхать.
Die Lösung bleibt gleichmässig feucht. | Раствор остаётся равномерно влажным.
Die Fläche ist für den Durchgang gesperrt. | Участок закрыт для прохода.`})
];

const uk2Materialdepo = {
  3: ["1","2","3","4","5","6"],
  7: ["1","2","3","4","5","6","7","8","9","10","11","12","13","14"],
  12: ["1","2","3","4/4.1","4.2","4.3","5","5","6","7","8","9","10","11","12","13","14","15"],
  18: ["1.1","1.2","1.3","2.1","2.2/2.3","3","4","5","6","7","8","9","10","11","12","13","14","14","15"],
  24: ["1.1","1.2","1.3","2","3","4","5","6","7","8","9","10","11","12","13","14.1","14.2","15","16.1","16.2","17"],
  30: ["1.1","1.2","1.3","2","3","4","5","6","7","8"],
  35: ["1.1","1.2","1.3","2","3","4","5","6","7","8","9","10","11","12.1","12.2","12.3","13"],
  43: ["1.1","1.2","1.3","2","3","4","5","6","7","8","9","10","11","12","13","14","15","16","17","-","-","18.1","18.2","18.3","18.4"],
  47: ["1.1","1.2","1.3","2","3","4","5","6","7","8","9/10","11"],
  52: ["1.1","1.2","1.3","2","3","4","5","6","7","8","9","10/11","-","12","13","14.1","14.2/14.3"],
  58: ["1.1","1.2","1.3","2","3","4","5","6","7","8","9","10","-","11","12","13","14","14","15","16","16.1","16.2/16.3"],
  64: ["1.1","1.2","1.3","2","3","4","5","6","7","8","9","10","11","12","13","14","15","16/17","18"],
  71: ["1.1","1.2","1.3","2","3","4","5","6","7","8","9","10","11","12","13","14","15","16","17","18","19","20","21.1/21.2","21.3","21.4"],
  77: ["1.1","1.2","1.3","2","3","4","5","6","7","8","9","10","11","12","13","14","15","16","17/18","19","20","21.1","21.3","21.2/21.4","22","23","24","25","26"],
  81: ["1.1","1.2","1.3","2","3","4","5.1","5.2","6.1","6.2","6.3","7","8.1/8.2","9","10","11","12"],
  87: ["1.1","1.2","1.3","2","3","4","5","6","7","8","4","9","10","11","11","11","12"],
  93: ["1.1","1.2","1.3","2","3","5","6","7","5.1/5.2/5.3","4"],
  100: ["1.1","1.2","1.3","2","3","4","5","6","7","8","9","10","11"],
  106: ["1.1","1.2","1.3","2","3","4","5","6","7","8","9","10","11","12","13","14","15.1/15.2"],
  112: ["1.1","1.2","1.3","2","3","4","5","6","7","8","9","10","11","12","13"],
};
uk2Topics.forEach(topic => {
  const page = ({42: 43, 70: 71, 76: 77})[topic.depoPage] ?? topic.depoPage;
  topic.materialdepo = { page, numbers: uk2Materialdepo[page] };
});
// Preserve the original checkbox keys after inserting item 11 on PDF page 58.
const showerDeep = uk2Topics.find(t => t.n === '11');
showerDeep.depotKeys = showerDeep.depot.map((_, i) => {
  if (i === 13) return 'handpad';
  return i > 13 ? i - 1 : i;
});
topics.push(...uk2Topics);

