const pair=s=>s.split(' | ');
const lines=s=>s.trim().split('\n').map(pair);
const topics=[
{id:'entsorgen',n:'01',title:'Abfälle und Wertstoffe entsorgen',ru:'Утилизация отходов и вторсырья',competence:'e2',pages:[1,5],desc:'Abfallarten erkennen, richtig trennen und für die Sammelstelle bereitstellen.',goal:pair('Abfälle der Anlage umweltgerecht trennen. Arbeit vorbereiten, sicher durchführen und fachgerecht abschliessen. | Сортировать отходы объекта с учётом экологии. Подготовить, безопасно выполнить и правильно завершить работу.'),
depot:lines(`Schutzbrille | Защитные очки
Sicherheitsschuhe | Защитная обувь
Handschuhe | Перчатки
Sammelbehälter für Abfälle | Ёмкости для сбора отходов
Signalisation | Средства обозначения рабочей зоны
Ölbinder | Сорбент для масла
Reinigungsmaterial | Уборочные материалы
Löschmittel | Средства пожаротушения
Erste Hilfe / Augendusche | Первая помощь / устройство для промывания глаз`),
groups:[{de:'Einzelauftrag, Sortieren und bereitstellen',ru:'Индивидуальное задание, сортировка и подготовка',steps:lines(`Arbeitsplatz signalisieren. | Обозначить рабочее место.
Entsorgungsbehälter, z. B. Mulden und Kanister, getrennt nach Abfallart bereitstellen. | Подготовить отдельные ёмкости по видам отходов, например контейнеры и канистры.
Container mit Mischabfällen entgegennehmen. | Принять контейнер со смешанными отходами.
Abfälle sortieren und bereitstellen. | Рассортировать и подготовить отходы.
Arbeit mit der Kursleitung besprechen. | Обсудить выполненную работу с руководителем курса.
Übungsplatz aufräumen. | Убрать учебную площадку.`)}],
important:lines(`Behälter und Gebinde klar beschriften. | Чётко подписывать ёмкости и тару.
Transportmenge und Transportvorschriften beachten. | Учитывать количество перевозимых отходов и правила перевозки.
PSA und Signalisation einplanen; Abfälle dürfen nicht in die Umwelt gelangen. | Предусмотреть средства индивидуальной защиты и обозначение зоны; не допускать попадания отходов в окружающую среду.
Im Abfallkalender der jeweiligen Gemeinde die lokale Entsorgung nachschlagen. | Проверять местный порядок утилизации по Abfallkalender соответствующей общины.
Im Gruppenauftrag kontrollieren die Gruppen gegenseitig die Sortierung und berichtigen Fehler. | В групповом задании группы проверяют сортировку друг друга и исправляют ошибки.`),
knowledge:lines(`20 Abfallarten im Kurs: Betriebskehricht, Bioabfall, Elektrogeräte, Getränkekarton, Glas, Grubengut, Hauskehricht, Karton, Kunststoff/Plastik, Metall, Öl, Papier, PET-Flaschen, Plastikflaschen, Pneus, Sonderabfall, Sperrgut, Styropor, Textilien, Tierkörper. | 20 видов отходов в курсе: производственный мусор, биоотходы, электроприборы, упаковка для напитков, стекло, инертные минеральные отходы, бытовой мусор, картон, пластик, металл, масло, бумага, ПЭТ-бутылки, пластиковые бутылки, шины, особые отходы, крупногабаритные отходы, пенополистирол, текстиль, туши животных.
Zu jeder Abfallart beantworten: Was ist es? Wo entsorgen? Was gehört dazu, was nicht? Ist die Entsorgung kostenpflichtig? | Для каждого вида ответить: что это? Где утилизировать? Что относится и не относится к этому виду? Платная ли утилизация?`),
checks:lines(`Sind die Behälter eindeutig beschriftet und die Abfälle richtig getrennt? | Однозначно ли подписаны ёмкости и правильно ли рассортированы отходы?
Ist der Arbeitsplatz nach der Arbeit aufgeräumt? | Убрано ли рабочее место после работы?`),quiz:{q:'Was bereitest du vor der Annahme der Mischabfälle vor?',ru:'Что нужно подготовить до приёма смешанных отходов?',answers:lines(`Getrennte Entsorgungsbehälter nach Abfallart. | Отдельные ёмкости по видам отходов.
Einen einzigen unbeschrifteten Behälter. | Одну неподписанную ёмкость.
Nur das Reinigungsmaterial für den Abschluss. | Только уборочные материалы для завершения.`),why:pair('Zuerst signalisieren, dann getrennte Behälter bereitstellen; erst danach Mischabfälle entgegennehmen. | Сначала обозначают рабочее место, затем готовят отдельные ёмкости и только после этого принимают смешанные отходы.')}
},
{id:'lagern',n:'02',title:'Lagern von Materialien',ru:'Хранение материалов',competence:'e1',pages:[6,10],desc:'Waren kontrollieren, nach FIFO einlagern und den Bestand dokumentieren.',goal:pair('Lieferungen korrekt abwickeln, ein Lager sicher und wirtschaftlich betreuen und Lagerkontrollen durchführen. | Правильно принимать поставки, безопасно и экономно вести склад и контролировать запасы.'),
depot:lines(`Sicherheitsschuhe | Защитная обувь
Chemikalienresistente Arbeitshandschuhe | Химически стойкие рабочие перчатки
Schutzbrille, z. B. bei Chemikalien | Защитные очки, например при работе с химикатами
Lagergestell und benötigtes Werkzeug | Стеллаж и необходимый инструмент
Lagermaterial | Материалы для хранения`),
groups:[{de:'Arbeitsablauf, Warenlagerung',ru:'Порядок работы, хранение товаров',steps:lines(`Zu zweit eine Arbeitsgruppe bilden. | Образовать рабочую группу из двух человек.
Regal nach Aufbauanleitung und Muster aufbauen; Lagerplatz einrichten. | Собрать стеллаж по инструкции и образцу; организовать место хранения.
Warenlieferung entgegennehmen und kontrollieren. | Принять и проверить поставку.
Bei fehlerhafter Lieferung einen Vermerk im Lieferschein machen. | При ошибке в поставке сделать отметку в накладной.
Lieferschein unterzeichnen. | Подписать накладную.
Ware korrekt transportieren. | Правильно транспортировать товар.
Ware korrekt nach FIFO einlagern. | Разместить товар по принципу FIFO.
Warendokumentation und Ist-Bestand nachtragen; bei Fehlbestand nachbestellen. | Обновить документацию и фактические остатки; при нехватке оформить заказ.
Verpackungen entsorgen oder zurückführen. | Утилизировать или вернуть упаковку.
Einhaltung der Sicherheitsbestimmungen sicherstellen. | Обеспечить соблюдение требований безопасности.
Lager unterhalten und reinigen. | Обслужить и убрать склад.`)}],
important:lines(`Bodenbelastbarkeit, Nutzlast der Gestelle und Standfestigkeit der Lasten prüfen. | Проверять допустимую нагрузку на пол и стеллажи, устойчивость грузов.
Produkte nicht mischen und nur in Originalverpackung lagern. | Не смешивать продукты и хранить их только в оригинальной упаковке.
Gefährliche Stoffe nach den jeweiligen Lagervorschriften lagern; Sicherheitsdatenblätter bereithalten. | Хранить опасные вещества согласно соответствующим правилам; иметь паспорта безопасности.
Bei fehlerhafter oder beschädigter Lieferung die vorgesetzte Person informieren. | При ошибочной или повреждённой поставке сообщать руководителю.
Notfalltafel sichtbar anbringen, Augendusche und Sanitätskoffer bereithalten. | Разместить на видном месте таблицу экстренных контактов, подготовить устройство для промывания глаз и аптечку.
Gemäss Kursunterlage das Ablaufdatum mobiler Augenduschen vierteljährlich prüfen; Mängel der vorgesetzten Person oder BESIBE melden. | По материалам курса ежеквартально проверять срок годности переносных средств промывания глаз; о дефектах сообщать руководителю или BESIBE.`),
knowledge:lines(`FIFO = First in, first out: neue Ware hinten, alte Ware vorne. | FIFO = First in, first out: новый товар сзади, старый спереди.
Lieferung mit Bestellung und Lieferschein vergleichen. Mängel schriftlich erfassen und das weitere Vorgehen klären. | Сопоставить поставку с заказом и накладной. Письменно зафиксировать недостатки и согласовать дальнейшие действия.
Lieferschein: Lieferant und Empfänger, Lieferdatum, genaue Warenbezeichnung, Menge und Unterschrift des Empfängers. | Накладная: поставщик и получатель, дата, точное название товара, количество и подпись получателя.
Bestände übersichtlich und wirtschaftlich halten: Regale und Boxen beschriften, Inventarlisten führen und Haltbarkeit beachten. | Поддерживать порядок и разумный запас: подписывать стеллажи и ящики, вести инвентарные списки и учитывать срок хранения.`),
checks:lines(`Stimmen Lieferung, Bestellung und Lieferschein überein und sind Abweichungen erfasst? | Совпадают ли поставка, заказ и накладная; зафиксированы ли отклонения?
Sind FIFO, Lagerplatz und aktueller Ist-Bestand berücksichtigt? | Учтены ли FIFO, место хранения и фактический остаток?`),table:true,
quiz:{q:'Wohin kommt neu gelieferte Ware beim FIFO-Prinzip?',ru:'Куда помещают новый товар по принципу FIFO?',answers:lines(`Hinter die ältere Ware. | За более старым товаром.
Vor die ältere Ware. | Перед более старым товаром.
Unsortiert auf einen freien Platz. | На любое свободное место без сортировки.`),why:pair('First in, first out: ältere Ware zuerst verwenden; neue Ware hinten einräumen. | First in, first out: сначала использовать старый товар; новый размещать сзади.')}
},
{id:'verbundsteine',n:'03',title:'Verbundsteine verlegen und Senkungen beheben',ru:'Укладка брусчатки и устранение просадок',competence:'b4',pages:[11,15],desc:'Untergrund vorbereiten, Splittplanie abziehen und Randabschluss anbetonieren.',goal:pair('Unter Anleitung den Untergrund vorbereiten, Verbundsteine verlegen und Abschlusssteine anbetonieren. | Под руководством подготовить основание, уложить брусчатку и закрепить край бетоном.'),
depot:lines(`Schutzbrille | Защитные очки
Handschuhe | Перчатки
Sicherheitsschuhe | Защитная обувь
Doppelmeter | Складной двухметровый метр
Faltsignal | Складной предупреждающий знак
Schaufel | Лопата
Rechen | Грабли
Schweizerkelle, gross und klein | Швейцарская кельма, большая и малая
Pflasterkübel | Строительное ведро
Giesskanne | Лейка
Gummihammer | Резиновая киянка
Abziehlatte | Правило для выравнивания
Führungsrohre | Направляющие трубы
Wasserpinsel | Кисть для смачивания водой
Splitt | Щебёночная крошка
Fertigbeton (0–16) | Готовая бетонная смесь (0–16)
Wasser | Вода
Wasserwaage (Ergänzung) | Строительный пузырьковый уровень (дополнение)`),
groups:[{de:'Vorarbeiten',ru:'Подготовительные работы',steps:lines(`Arbeitsbereich signalisieren. | Обозначить рабочую зону.
Arbeitsmaterial bereitstellen. | Подготовить материалы и инструмент.
Lose Verschmutzungen entfernen. | Удалить рыхлые загрязнения.
Einzelnen Verbundstein mit zwei Schlitzschraubenziehern lösen. Bei festsitzendem Stein nennt die Unterlage Bohrung, Dübel und Ringschraube als Hilfsmittel. | Извлечь один камень двумя шлицевыми отвёртками. Для застрявшего камня в документе указаны сверление, дюбель и винт с кольцом.
Abgesackte Steine entfernen und reinigen. | Удалить и очистить просевшие камни.
Verwurzelungen, Verschmutzungen und ungeeignetes Unterbaumaterial entfernen. | Удалить корни, загрязнения и неподходящий материал основания.
Fundationsschicht, z. B. aus Recyclingmaterial, einbauen und mit Handstampfer verdichten. | Устроить несущий слой, например из вторичного материала, и уплотнить ручной трамбовкой.`)},
{de:'Verbundsteine verlegen',ru:'Укладка брусчатки',steps:lines(`Splitt (3–6 mm oder 4–8 mm) für die Planie mit der Kelle verteilen. | Распределить кельмой щебёночную крошку (3–6 или 4–8 мм) для выравнивающего слоя.
Führungsrohre einmessen. | Выставить направляющие трубы по замерам.
Splittfläche mit der Abziehlatte in Links-rechts-Bewegungen abziehen. | Выровнять слой правилом движениями влево и вправо.
Verbundsteine nach Verlegebild im Reihenverband verlegen. | Уложить камни рядами согласно схеме укладки.
Unebenheiten mit dem Gummihammer ausgleichen. | Устранить неровности резиновой киянкой.`)},
{de:'Randabschluss anbetonieren',ru:'Бетонирование края',steps:lines(`Beton mit steifer bis plastischer Konsistenz anmischen. | Замешать бетон жёсткой или пластичной консистенции.
Verbundsteine vornässen. | Предварительно смочить камни.
Splitt um ein Drittel der Verbundsteinbreite bis zum festen Boden abtragen. | Удалить крошку на треть ширины камня до прочного основания.
Verbundsteine mit Beton unterfangen. | Подвести бетон под камни.
Bordung bis zu zwei Dritteln des Verbundsteins erstellen. | Выполнить бетонный упор до двух третей высоты камня.
Werkzeug waschen und aufräumen. | Вымыть и убрать инструмент.
Signalisation abräumen. | Убрать обозначение рабочей зоны.`)}],
important:lines(`Arbeitsfläche signalisieren und absperren; PSA tragen. | Обозначить и оградить рабочую зону; использовать средства индивидуальной защиты.
Fugen für besseren Halt der Fläche einsanden. | Заполнить швы песком для устойчивости покрытия.
Bei grösseren Flächen wird laut Unterlage eine Rüttelplatte zum Ausgleichen verwendet. | Для больших площадей в документе указано применение виброплиты для выравнивания.
Abbindezeit des Betons beachten, bevor die Fläche betreten wird. | Учитывать время схватывания бетона до выхода на поверхность.
Gebrauchte Verbundsteine nach Möglichkeit wiederverwenden. | По возможности повторно использовать снятую брусчатку.`),
knowledge:lines(`Verbundsteine bestehen in der Regel aus Beton und werden auf einer Splittplanie verlegt. | Брусчатка обычно изготовлена из бетона и укладывается на выравнивающий слой щебёночной крошки.
Vorab Materialmenge, Verlegemuster, Materialbedarf und Zeitaufwand planen. | Заранее спланировать количество материала, схему укладки, потребность в материалах и время.`),
checks:lines(`Sind Verlegebild und Ebenheit geprüft? | Проверены ли схема укладки и ровность?
Sind die Fugen eingesandet und ist die Abbindezeit berücksichtigt? | Заполнены ли швы песком и учтено ли время схватывания?`),
quiz:{q:'Welche Splittkörnungen nennt die Kursunterlage für die Planie?',ru:'Какие фракции крошки указаны в документе для выравнивающего слоя?',answers:lines(`3–6 mm oder 4–8 mm. | 3–6 или 4–8 мм.
Nur 0–16 mm. | Только 0–16 мм.
Die Unterlage nennt keine Körnungen. | В документе фракции не указаны.`),why:pair('Für die Splittplanie nennt Praxis 03 die Körnungen 3–6 mm oder 4–8 mm; 0–16 gehört zur Materialangabe für Fertigbeton. | Для выравнивающего слоя в Praxis 03 указаны 3–6 или 4–8 мм; 0–16 относится к готовой бетонной смеси.')}
},
{id:'parkdienst',n:'04',title:'Parkdienst an Geräten und Maschinen',ru:'Техническое обслуживание устройств и машин',competence:'b2',pages:[16,19],desc:'Wartung vorbereiten, Geräte pflegen und die Betriebsbereitschaft kontrollieren.',goal:pair('Maschinen nach Herstellerangaben, Bedienungsanleitung und betrieblichen Vorgaben warten und fachgerecht einlagern. | Обслуживать машины согласно указаниям производителя, инструкции и правилам предприятия; правильно размещать на хранение.'),
depot:lines(`Arbeitshandschuhe / chemikalienresistente Gummihandschuhe | Рабочие / химически стойкие резиновые перчатки
Schutzbrille | Защитные очки
Sicherheitsschuhe | Защитная обувь
Gehörschutz | Защита слуха
Staubmaske | Пылезащитная маска
Warntafel | Предупреждающая табличка
Bedienungsanleitungen | Инструкции по эксплуатации
Auffangwanne, Trichter und Entsorgungsbehälter | Поддон, воронка и ёмкости для отходов
FI-Schutzschalter | Устройство защитного отключения (УЗО)
Ökobrennstoffe | Экологичное топливо
Schmierstoffe | Смазочные материалы
Reinigungsmittel und Lappen | Чистящие средства и ветошь
Werkzeugkoffer und Spezialschlüssel | Чемодан с инструментами и специальные ключи
Ladegeräte | Зарядные устройства
Maschinenzubehör und Verschleissteile | Принадлежности машин и изнашиваемые детали`),
groups:[{de:'Arbeitsablauf laut Kursunterlage',ru:'Порядок работы по материалам курса',steps:lines(`Betriebliche Vorgaben anhand des Wartungsplans klären. | Уточнить требования предприятия по плану обслуживания.
Bedienungsanleitung und Herstellerangaben lesen. | Прочитать инструкцию и указания производителя.
Arbeitsplatz einrichten: Geräte, Brennstoffe, Ladegeräte, Schmiermittel, Werkzeuge und Reinigungsmittel bereitstellen. | Подготовить рабочее место: машины, топливо, зарядные устройства, смазку, инструмент и чистящие средства.
Oberflächen reinigen und Serviceabdeckungen demontieren. | Очистить поверхности и снять сервисные крышки.
Luft- und Staubfilter demontieren, reinigen oder auswechseln und wieder montieren. | Снять воздушные и пылевые фильтры, очистить или заменить и установить обратно.
Zündkerzenstecker abziehen und auf Verunreinigung prüfen. | Снять колпачок свечи зажигания и проверить загрязнение.
Zündkerze bei Bedarf demontieren, mit Drahtbürste reinigen oder auswechseln und ohne Kraftaufwand wieder montieren. | При необходимости снять свечу, очистить проволочной щёткой или заменить; установить без чрезмерного усилия.
Zündkerzenstecker wieder aufsetzen. | Установить колпачок свечи обратно.
Schmierstoffe prüfen und bei Bedarf nachfüllen. | Проверить смазочные материалы и при необходимости долить.
Serviceabdeckungen wieder montieren. | Установить сервисные крышки.
Brennstoff füllen oder Batterien/Akku laden. | Заправить топливо либо зарядить батареи или аккумулятор.
Zustand der Werkzeuge prüfen und bei Bedarf auswechseln, z. B. Bürsten, Sägeblätter oder Fadenkopf. | Проверить рабочие элементы и при необходимости заменить: щётки, пильные полотна или триммерную головку.
Werkzeuge nach Vorgabe montieren, z. B. Bürsten oder Pad. | Установить рабочие элементы согласно требованиям, например щётки или пад.
Funktionskontrolle mit der erforderlichen PSA durchführen. | Проверить работу с необходимыми средствами индивидуальной защиты.
Für die Einlagerung Oberflächen und bewegliche Teile nach Herstellerangaben behandeln. | Перед хранением обработать поверхности и подвижные детали по указаниям производителя.
Arbeitsplatz aufräumen, altes Material entsorgen, Maschinen und Hilfsmittel einräumen. | Убрать рабочее место, утилизировать старые материалы, убрать машины и принадлежности.`)}],
important:lines(`Die Schritte sind eine Kursübersicht: gerätespezifische Sicherung und Wartung immer nach Bedienungsanleitung und Herstellerangaben durchführen. | Шаги представляют обзор курса: подготовку машины к безопасному обслуживанию и само обслуживание выполнять по инструкции и указаниям производителя.
Verbrennungsmotoren nur im Freien oder bei guter Belüftung testen. | Испытывать двигатели внутреннего сгорания только на открытом воздухе или при хорошей вентиляции.
Auch bei Funktionskontrollen gelten die Sicherheitsbestimmungen und die vorgeschriebene PSA. | При проверке работы также действуют требования безопасности и обязательные СИЗ.
Beim Laden Herstellervorschriften beachten; Batterien und Akkus können überhitzen. | При зарядке соблюдать указания производителя; батареи и аккумуляторы могут перегреться.
Auffangwannen und Behälter für flüssige Sonderabfälle vorsehen. | Предусмотреть поддоны и ёмкости для жидких особых отходов.`),
knowledge:lines(`Die Unterlage unterscheidet 2-Takt-, 4-Takt- und Dieselmotoren sowie Geräte mit Netzanschluss oder Akku/Batterie. | В документе различаются двухтактные, четырёхтактные и дизельные двигатели, а также устройства с сетевым питанием или аккумулятором.
Brennstoff, Schmierstoff, Ladetechnik und Wartung anhand der konkreten Herstellerangaben auswählen. | Выбирать топливо, смазку, способ зарядки и обслуживание по указаниям производителя конкретного устройства.
Unabhängig vom Antrieb die Schmierung von Getriebe und beweglichen Teilen prüfen und bei Bedarf nach Herstellervorgaben ergänzen. | Независимо от привода проверять смазку редуктора и подвижных деталей; при необходимости добавлять по указаниям производителя.`),
checks:lines(`Sind die Abdeckungen montiert und ist die Funktionskontrolle abgeschlossen? | Установлены ли крышки и завершена ли проверка работы?
Sind Maschine, Zubehör und Arbeitsplatz aufgeräumt und Altmaterialien entsorgt? | Убраны ли машина, принадлежности и рабочее место; утилизированы ли старые материалы?`),
quiz:{q:'Welche Angaben klärst du vor der Wartung zuerst?',ru:'Какие указания нужно уточнить перед обслуживанием?',answers:lines(`Wartungsplan, Bedienungsanleitung und Herstellerangaben. | План обслуживания, инструкцию и указания производителя.
Nur den Füllstand des Brennstofftanks. | Только уровень топлива.
Nur die Farbe des Geräts. | Только цвет устройства.`),why:pair('Betriebliche Vorgaben und Herstellerangaben bestimmen die Wartung des jeweiligen Geräts. | Требования предприятия и указания производителя определяют обслуживание конкретного устройства.')}
}
];
