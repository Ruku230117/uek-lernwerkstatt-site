// Supplement to Kurs 3 / Praxis 01. Examples checked against ERZ on 2026-10-18.
// Pairs: German primary wording and optional Russian translation.
topics.find(t=>t.id==='entsorgen').wasteTypes=[
{name:'Betriebskehricht',ru:'Остаточный мусор предприятий',slug:'betriebskehricht',
yes:lines(`Gebrauchte Hygieneartikel aus dem Betrieb | Использованные гигиенические изделия предприятия
Volle Beutel aus dem Staubsauger | Заполненные мешки пылесоса
Zusammengekehrter Schmutz (Wischgut) | Сметённый мусор
Zigarettenreste aus dem Aschenbecher | Окурки из пепельницы
Nicht separat verwertbare Kunststoffverpackungen | Пластиковая упаковка, не пригодная для отдельной переработки`),
no:lines(`Batterien oder Akkus → Sonderabfall | Батарейки и аккумуляторы → особые отходы
Defekte elektrische Geräte → Elektrogeräte | Неисправные электроприборы → электротехника
Metallteile und Glasflaschen → getrennte Wertstoffsammlungen | Металлические предметы и стеклянные бутылки → отдельный сбор вторсырья`),
note:pair('Gemeint ist hauskehrichtähnlicher Restabfall aus Betrieben. Betriebsspezifische Produktionsabfälle sind eine andere Kategorie. | Речь об остаточном мусоре предприятий, похожем на бытовой. Специфические производственные отходы — другая категория.')},
{name:'Bioabfall',ru:'Биоотходы',slug:'bioabfall',
yes:lines(`Schalen vom Rüsten von Obst und Gemüse | Очистки фруктов и овощей
Geschnittenes Gras und gesammeltes Laub | Скошенная трава и собранная листва
Kaffeesatz ohne Kapsel oder Beutel | Кофейная гуща без капсулы и пакетика
Zerbrochene Eierschalen | Яичная скорлупа
Speisereste aus Privathaushalten, auch Fleisch und Knochen | Остатки пищи из частных хозяйств, включая мясо и кости`),
no:lines(`Plastiktüten und Lebensmittelverpackungen | Пластиковые пакеты и упаковка продуктов
Katzenstreu und Hundekot | Наполнитель кошачьего туалета и собачьи экскременты
Lose Erde, Steine und Blumentöpfe | Грунт, камни и цветочные горшки
Flüssiges Speiseöl → Ölsammlung | Жидкое пищевое масло → сбор масел`),
note:pair('Biologisch abbaubar bedeutet nicht automatisch für den Bioabfall geeignet. Bei Beuteln verlangt ERZ den Gitteraufdruck. | Надпись «биоразлагаемый» не означает автоматическую пригодность для Bioabfall. ERZ требует для таких пакетов сетчатую маркировку.')},
{name:'Elektrogeräte',ru:'Электрические устройства',slug:'elektrogeraete',
yes:lines(`Ausgediente Kaffeemaschine | Отслужившая кофемашина
Defekter Staubsauger | Неисправный пылесос
Alter Computer samt Tastatur | Старый компьютер с клавиатурой
Elektrisch angetriebene Bohrmaschine | Электрическая дрель
Nicht mehr benötigte Stromkabel | Ненужные электрические кабели`),
no:lines(`Lose Batterien und Akkus → Sonderabfall | Отдельные батарейки и аккумуляторы → особые отходы
Handwerkzeug ohne elektrischen Antrieb → Metall | Ручной инструмент без электропривода → металл
Benzin-Rasenmäher → Grossmetall statt Elektrosammlung | Бензиновая газонокосилка → крупный металлолом, не сбор электротехники`),
note:pair('Entscheidend ist der elektrische Antrieb: Ein Benzinmotor macht ein Gerät nicht zum Elektrogerät. | Важен электрический привод: наличие бензинового двигателя не делает устройство электроприбором.')},
{name:'Getränkekarton',ru:'Многослойные картонные упаковки напитков',slug:'getraenkekarton',
yes:lines(`Leere Verbundkartons für Milch | Пустые многослойные упаковки молока
Ausgetrunkene Saftkartons | Пустые упаковки сока
Leere Eistee-Verbundpackungen | Пустые многослойные упаковки холодного чая
Rahm-Verbundkartons ohne Inhalt | Пустые многослойные упаковки сливок
Leere Suppenpackungen aus Getränkekarton | Пустые многослойные картонные упаковки супа`),
no:lines(`Gewöhnliche Versandkartons → Kartonsammlung | Обычные почтовые коробки → сбор картона
PET-Getränkeflaschen → PET-Sammlung | ПЭТ-бутылки напитков → сбор PET
Nachfüllbeutel und andere Verbundverpackungen sind keine Getränkekartons | Пакеты для долива и другая комбинированная упаковка не являются Getränkekarton`),
note:pair('Die innere Beschichtung unterscheidet sie von gewöhnlichem Karton. Nicht zur Kartonsammlung geben; leer und flachgedrückt separat sammeln. | Внутреннее покрытие отличает их от обычного картона. Не сдавать в сбор картона; опорожнять, сплющивать и собирать отдельно.')},
{name:'Glas',ru:'Стеклянная тара',slug:'glas',
yes:lines(`Leere Weinflaschen aus Glas | Пустые стеклянные бутылки вина
Ausgetrunkene Bierflaschen | Пустые пивные бутылки
Geleerte Konfitürengläser | Пустые банки варенья
Leere Gurkengläser | Пустые банки солёных огурцов
Leere Parfümflakons aus Glas | Пустые стеклянные флаконы духов`),
no:lines(`Spiegel und Scheiben aus Fenstern → Grubengut | Зеркала и оконное стекло → Grubengut
Gläser zum Trinken → kleine Mengen Hauskehricht, sonst Grubengut | Стаканы → небольшие количества в Hauskehricht, иначе Grubengut
Gläserne Auflaufformen → Grubengut | Стеклянные формы для запекания → Grubengut`),
note:pair('Beim Glascontainer geht es um Glasverpackungen (Hohlglas). Nicht jedes gläserne Objekt gehört hinein. | В контейнере для стекла собирают стеклянную тару (Hohlglas). Не любой стеклянный предмет подходит для этого сбора.')},
{name:'Grubengut',ru:'Инертные минеральные и стеклоподобные отходы',slug:'grubengut',
yes:lines(`Kaputte Töpfe aus Ton | Разбитые глиняные горшки
Zerbrochene Teller aus Porzellan | Разбитые фарфоровые тарелки
Alte Spiegel ohne Rahmen | Старые зеркала без рам
Einzelne Backsteine und Dachziegel | Отдельные кирпичи и кровельная черепица
Scheiben aus Fenstern oder Möbeln | Стекло окон или мебели`),
no:lines(`Gipsabfälle | Гипсовые отходы
Glas- und Steinwolle | Стеклянная и каменная вата
Asbesthaltige oder zerbrochene Eternitplatten → spezieller Entsorgungsweg | Асбестосодержащие или разбитые плиты Eternit → специальная утилизация`),
note:pair('Grubengut ist nicht gleich beliebiger Bauschutt. ERZ nimmt Bauschutt nur in haushaltsüblichen Mengen im Recyclinghof an, nicht beim Mobilen Recyclinghof. | Grubengut не означает любой строительный мусор. ERZ принимает строительный мусор только в бытовых количествах в Recyclinghof, не в мобильном пункте.')},
{name:'Hauskehricht',ru:'Остаточный бытовой мусор',slug:'hauskehricht',
yes:lines(`Gebrauchte Windeln und andere Hygieneprodukte | Использованные подгузники и другие гигиенические изделия
Gefüllte Staubsaugerbeutel | Заполненные мешки пылесоса
Benutztes Katzenstreu | Использованный наполнитель кошачьего туалета
Kleine Papierfetzen statt gebündeltem Altpapier | Мелкие обрывки бумаги, не связанная макулатура
Ausgekehrter Schmutz und Zigarettenreste | Сметённый мусор и окурки`),
no:lines(`Farbreste und Medikamente → Sonderabfall | Остатки красок и лекарства → особые отходы
Elektrische Geräte und lose Akkus → separate Sammlungen | Электроприборы и отдельные аккумуляторы → отдельный сбор
Flaschen aus Glas und Metallgegenstände → Wertstoffsammlungen | Стеклянные бутылки и металлические предметы → сбор вторсырья`),
note:pair('In der Stadt Zürich ist der Züri-Sack für diesen Restabfall vorgesehen. Brennbar allein bedeutet nicht, dass etwas in den Hauskehricht gehört. | В городе Цюрих для такого остаточного мусора предусмотрен Züri-Sack. Одной горючести недостаточно для отнесения отхода к Hauskehricht.')},
{name:'Karton',ru:'Картон',slug:'karton',
yes:lines(`Saubere Schachteln von Postsendungen | Чистые коробки почтовых отправлений
Leere Früchte- und Gemüsekisten aus Karton | Пустые картонные коробки фруктов и овощей
Zusammengefaltete Papiertragetaschen | Сложенные бумажные пакеты
Saubere Kartonverpackungen | Чистая картонная упаковка
Waschmittelkartons nach Entfernen der Plastikgriffe | Коробки стирального порошка после удаления пластиковых ручек`),
no:lines(`Fettige Pizzakartons mit Speiseresten → Hauskehricht | Жирные коробки пиццы с остатками пищи → Hauskehricht
Milch-Verbundkartons → Getränkekartonsammlung | Многослойные картонные упаковки молока → отдельный сбор Getränkekarton
Sagex und Tiefkühlverpackungen | Пенополистирол и упаковка замороженных продуктов`),
note:pair('Bei einer Pizzaschachtel darf nur der saubere, unbeschichtete Teil in die Kartonsammlung. | От коробки пиццы в сбор картона подходит только чистая часть без покрытия.')},
{name:'Kunststoff/Plastik',ru:'Пластик',slug:'kunststoff-plastik',
yes:lines(`Becher von Joghurt ohne Inhalt | Пустые стаканчики йогурта
Leere Kunststoffschalen von Gemüse | Пустые пластиковые лотки овощей
Folien von Verpackungen | Упаковочные плёнки
Luftpolsterfolie aus Paketen | Пузырчатая упаковочная плёнка
Leere Shampoo-Nachfüllbeutel | Пустые пакеты для долива шампуня`),
no:lines(`PET-Flaschen für Getränke → separate PET-Sammlung | ПЭТ-бутылки напитков → отдельный сбор PET
Sagex → separate Styroporsammlung | Пенополистирол → отдельный сбор Styropor
Spielzeug aus Plastik und Gartenschläuche | Пластиковые игрушки и садовые шланги
Stark verschmutzte Verpackungen mit Inhalt | Сильно загрязнённая упаковка с содержимым`),
note:pair('Diese Beispiele beziehen sich auf die Kunststoffsammlung nach ERZ. Säcke werden über teilnehmende Anbieter zurückgegeben; ERZ nimmt keine Kunststoff-Sammelsäcke entgegen. | Примеры относятся к сбору пластика по информации ERZ. Мешки возвращают участвующим операторам; ERZ не принимает мешки для сбора пластика.')},
{name:'Metall',ru:'Металл',slug:'metall',
yes:lines(`Leere Dosen von Getränken oder Konserven | Пустые банки напитков и консервов
Besteck aus Metall | Металлические столовые приборы
Nägel und Schrauben aus Metall | Металлические гвозди и шурупы
Pfannen und Backbleche | Сковороды и противни
Ausgediente Regale aus Metall | Отслужившие металлические стеллажи`),
no:lines(`Aerosoldosen und Gasflaschen → Sonderabfall | Аэрозольные баллоны и газовые баллоны → особые отходы
Elektrische Geräte → Elektrosammlung | Электрические устройства → сбор электротехники
Batterien und Akkus → Sonderabfall | Батарейки и аккумуляторы → особые отходы`),
note:pair('Ein Gegenstand ist nicht schon wegen seines Metallgehäuses für die Metallsammlung geeignet. Bei Kleinteilen und Grossmetall gelten unterschiedliche Abgabestellen. | Металлический корпус сам по себе не означает пригодность предмета для сбора металла. Для мелкого и крупного металла предусмотрены разные места сдачи.')},
{name:'Öl',ru:'Масло',slug:'oel',
yes:lines(`Verbrauchtes Öl aus der Fritteuse im Haushalt | Использованное масло домашней фритюрницы
Flüssiges Speiseöl vom Braten | Жидкое пищевое масло после жарки
Motorenschmieröl aus dem Haushalt | Бытовые остатки моторного масла
Getriebeschmieröl aus dem Haushalt | Бытовые остатки трансмиссионного масла
Hydrauliköl aus dem Haushalt | Бытовые остатки гидравлического масла`),
no:lines(`Festes Bratfett → Bioabfall | Твёрдый жир после жарки → Bioabfall
Gewerbliche oder industrielle Öl- und Fettabfälle → gesonderte Entsorgung | Масляные и жировые отходы бизнеса и промышленности → отдельная утилизация`),
note:pair('Speiseöl und Mineralöl getrennt sammeln. Die hier beschriebene Haushaltssammlung ist kein Entsorgungsweg für gewerbliche Öle. Nie in Ausguss oder Toilette giessen. | Пищевые и минеральные масла собирать раздельно. Описанный бытовой сбор не предназначен для масел предприятий. Не выливать в раковину или унитаз.')},
{name:'Papier',ru:'Бумага',slug:'papier',
yes:lines(`Gelesene Zeitungen | Прочитанные газеты
Alte Zeitschriften | Старые журналы
Leere Briefumschläge | Пустые конверты
Unbeschichtete Werbeprospekte | Рекламные буклеты без покрытия
Buchseiten ohne Deckel und Rückseite | Страницы книг без обложки и задней части переплёта`),
no:lines(`Papiertragetaschen und Schachteln → Karton | Бумажные пакеты и коробки → картон
Beschmutztes oder mit Kunststoff beschichtetes Papier | Грязная бумага или бумага с пластиковым покрытием
Papierfetzen und Getränkekartons | Мелкие обрывки бумаги и многослойная упаковка напитков`),
note:pair('Papier und Karton sind getrennte Sammlungen. Auch eine Papiertasche gehört in Zürich zum Karton. | Бумага и картон собираются отдельно. В Цюрихе бумажный пакет относится к сбору картона.')},
{name:'PET-Flaschen',ru:'ПЭТ-бутылки',slug:'pet-getraenkeflaschen',
yes:lines(`Leere PET-Wasserflaschen | Пустые ПЭТ-бутылки воды
PET-Flaschen von Süssgetränken | ПЭТ-бутылки сладких напитков
Milchflaschen aus PET mit blau-gelbem PET-Recycling-Signet | ПЭТ-бутылки молока с сине-жёлтым знаком PET-Recycling`),
no:lines(`Shampooflaschen → Plastikflaschensammlung | Бутылки шампуня → сбор Plastikflaschen
Flaschen von Essig oder Öl → Plastikflaschensammlung | Пластиковые бутылки уксуса или масла → сбор Plastikflaschen
Milchflaschen aus anderem Kunststoff ohne das PET-Recycling-Signet | Молочные бутылки из другого пластика без знака PET-Recycling`),
note:pair('Nicht nur auf die Flaschenform achten: Material, ursprünglicher Inhalt und Recyclingsignet sind entscheidend. Für PET gibt es eigene Sammelcontainer. | Важна не только форма бутылки: учитывать материал, исходное содержимое и знак переработки. Для PET предусмотрены отдельные контейнеры.')},
{name:'Plastikflaschen',ru:'Пластиковые бутылки, кроме отдельного сбора PET',slug:'plastikflaschen',
yes:lines(`Geleerte Flaschen von Shampoo | Пустые бутылки шампуня
Leere Duschgelflaschen | Пустые бутылки геля для душа
Leere Sonnencrèmeflaschen | Пустые бутылки солнцезащитного средства
Geleerte Waschmittelflaschen | Пустые бутылки средства для стирки
Milchflaschen aus Kunststoff ausserhalb der PET-Sammlung | Пластиковые молочные бутылки, не относящиеся к сбору PET`),
no:lines(`Getränkeflaschen mit PET-Signet → PET-Sammlung | Бутылки напитков со знаком PET → сбор PET
Folien und Plastiktragetaschen → Kunststoffsammlung oder Restabfall | Плёнки и пластиковые пакеты → сбор пластика или остаточный мусор
Becher und Nachfüllbeutel aus Kunststoff → keine Flaschensammlung | Пластиковые стаканчики и пакеты для долива → не сбор бутылок`),
note:pair('Nur geleert abgeben und Metallverschlüsse entfernen. Die Flaschensammlung und die gemischte Kunststoffsammlung sind unterschiedliche Sammelwege. | Сдавать опорожнёнными, металлические крышки снимать. Сбор пластиковых бутылок и смешанный сбор пластика — разные способы сбора.')},
{name:'Pneus',ru:'Шины',slug:'pneus',
yes:lines(`Abgefahrene Personenwagenreifen bis 22 Zoll | Изношенные шины легковых автомобилей до 22 дюймов
Alte Winterreifen vom Personenwagen bis 22 Zoll | Старые зимние шины легкового автомобиля до 22 дюймов
Ausgediente Motorradreifen | Отслужившие мотоциклетные шины`),
no:lines(`Batterien und andere Autoteile → andere Entsorgungswege | Аккумуляторы и другие детали автомобиля → другие способы утилизации
Reifen von Lastwagen oder Traktoren → nicht diese ERZ-Annahme | Шины грузовиков или тракторов → не этот приём ERZ
Velo- und Motorfahrradreifen in kleinen Haushaltsmengen → Hauskehricht | Велосипедные и мопедные шины в небольших бытовых количествах → Hauskehricht`),
note:pair('Die Reifenart und die Annahmebedingungen beachten. Dass etwas ein Pneu ist, bedeutet nicht, dass jede Sammelstelle es annimmt. | Учитывать вид шины и условия приёма. Не каждый пункт принимает любые шины.')},
{name:'Sonderabfall',ru:'Особые, в том числе опасные отходы',slug:'sonderabfall',
yes:lines(`Ausgediente Batterien und Akkus | Отслужившие батарейки и аккумуляторы
Übrig gebliebene Farben und Lacke | Остатки красок и лаков
Alte Lösungsmittel und Reinigungschemikalien | Старые растворители и чистящие химикаты
Nicht mehr benötigte Medikamente | Ненужные лекарства
Aerosoldosen, etwa von Deo oder Haarspray | Аэрозольные баллоны, например дезодоранта или лака для волос
Defekte LED- und Energiesparlampen | Неисправные светодиодные и энергосберегающие лампы`),
no:lines(`Möbelstücke → Sperrgut | Предметы мебели → Sperrgut
Komplette elektrische Geräte → Elektrosammlung | Электрические устройства целиком → сбор электротехники
Waffen oder Munition → Polizei, keine gewöhnliche Sonderabfallsammlung | Оружие или боеприпасы → полиция, не обычный сбор особых отходов`),
note:pair('Chemische Reste nicht zusammenschütten. Möglichst im Originalgebinde belassen; Behälter eindeutig beschriften. Unbekannte Stoffe gehören zur Fachannahme. | Не смешивать химические остатки. По возможности оставлять в исходной таре; чётко подписывать ёмкости. Неизвестные вещества сдавать специалистам.')},
{name:'Sperrgut',ru:'Крупногабаритные горючие отходы',slug:'sperrgut',
yes:lines(`Ausgediente Matratzen | Отслужившие матрасы
Alte Teppiche | Старые ковры
Grosse Möbel aus brennbaren Materialien | Крупная мебель из горючих материалов
Nicht mehr brauchbare grosse Reisekoffer | Непригодные большие чемоданы
Alte Ski | Старые лыжи`),
no:lines(`Waschmaschinen und andere Elektrogeräte | Стиральные машины и другие электроприборы
Kleiner Restabfall für den Züri-Sack | Мелкий остаточный мусор для Züri-Sack
Öfen → gesonderten Entsorgungsweg abklären | Печи → уточнять отдельный способ утилизации`),
note:pair('Sperrgut ist für den Kehrichtsack zu sperrig. Verschiedene Materialien an Möbeln möglichst gut trennen. | Sperrgut слишком громоздок для мусорного пакета. Разные материалы мебели по возможности разделять.')},
{name:'Styropor',ru:'Пенополистирол (EPS, Sagex)',slug:'styropor',
yes:lines(`Saubere weisse EPS-Formteile als Geräteschutz | Чистые белые формованные детали EPS для защиты техники
Weisse, reine Sagex-Verpackungsblöcke ohne Lebensmittelkontakt | Белые чистые упаковочные блоки Sagex, не являющиеся пищевой упаковкой
Saubere weisse EPS-Platten ohne Fremdmaterial | Чистые белые плиты EPS без посторонних материалов`),
no:lines(`Schalen von Fleisch oder Früchten | Лотки мяса или фруктов
Farbiges EPS-Material | Цветной пенополистирол
Lose Verpackungschips und Füllschnipsel | Упаковочные гранулы и мелкий наполнитель`),
note:pair('Für diese Sammlung zählt reines, weisses und sauberes EPS; Lebensmittelverpackungen sind ausgeschlossen. | Для этого сбора подходит чистый белый EPS без примесей; пищевая упаковка исключена.')},
{name:'Textilien',ru:'Текстиль',slug:'textilien',
yes:lines(`Saubere Hemden und T-Shirts, auch mit Schäden | Чистые рубашки и футболки, в том числе повреждённые
Saubere Jeans mit Löchern | Чистые джинсы с дырками
Saubere Bett- und Tischwäsche | Чистое постельное и столовое бельё
Saubere Stoffreste | Чистые остатки ткани
Schuhpaare, zusammengebunden | Пары обуви, связанные вместе`),
no:lines(`Verschmutzte Kleidung → Hauskehricht | Грязная одежда → Hauskehricht
Einzelne Schuhe und Gummistiefel | Одиночная обувь и резиновые сапоги
Kissen, Matratzen und Teppiche | Подушки, матрасы и ковры`),
note:pair('Nach der aktuellen Zürcher Regel sind auch beschädigte Textilien erlaubt, wenn sie sauber sind. In geschlossenen Säcken abgeben. | По актуальным правилам Цюриха допускается и повреждённый текстиль, если он чистый. Сдавать в закрытых пакетах.')},
{name:'Tierkörper',ru:'Трупы животных и отдельные животные побочные продукты',slug:'tierkoerper',
yes:lines(`Verstorbene Katzen oder Hunde im zugelassenen Gewichtsbereich | Умершие кошки или собаки в пределах допустимой массы
Tote Meerschweinchen | Мёртвые морские свинки
Tote Vögel | Мёртвые птицы
Schlachtabfälle aus einer Metzgerei | Отходы убоя из мясной лавки
Felle und Tierhaare | Шкуры и шерсть животных`),
no:lines(`Übrig gebliebenes Tierfutter | Остатки корма
Kot von Kleintieren | Экскременты мелких животных
Nester von Wespen, Hornissen oder Bienen | Гнёзда ос, шершней или пчёл
Grosstiere ab 200 kg → gesonderter Abholdienst | Крупные животные от 200 кг → специальная служба вывоза`),
note:pair('Nur an zugelassene Entsorger abgeben; Gewichtsgrenze der Annahmestelle beachten. Bei gefundenen Wildtierkadavern die Wildhut verständigen. | Сдавать только уполномоченным организациям; учитывать ограничение массы пункта приёма. При обнаружении трупа дикого животного уведомлять егерскую службу.')}
];

function wastePanels(t){
  return `<div class="waste-types">`+
    t.wasteTypes.map((w,i)=>`<section class="panel waste-type"><div class="panel-top"><h2><span class="waste-number">${String(i+1).padStart(2,'0')}</span> ${esc(w.name)}</h2>${translate()}</div>${ru(`<strong>${esc(w.name)} — ${esc(w.ru)}</strong>`)}<div class="waste-columns"><div><h3 class="waste-yes">✓ Gehört dazu, Beispiele</h3>${list(w.yes)}</div><div><h3 class="waste-no">× Gehört nicht in diese Sammlung</h3>${list(w.no)}</div></div><div class="notice"><strong>Merken:</strong> ${esc(w.note[0])}${ru(`<strong>Запомни:</strong> ${esc(w.note[1])}`)}</div><a class="source-link" href="https://www.stadt-zuerich.ch/de/umwelt-und-energie/entsorgung/was-entsorgen/${w.slug}.html" target="_blank" rel="noopener">Quelle: Stadt Zürich / ERZ, ${esc(w.name)} ↗</a></section>`).join('')+
    '</div>';
}

function bindWaste(t){
  const open=document.querySelector('[data-open-waste]');
  if(open)open.onclick=()=>{tab='abfallarten';topic(t)};
}
