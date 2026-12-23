// Тема, основания, разделы практикума и вопросы из редакционной библиотеки.
// Номера разделов считаются от первого подзаголовка статьи.
export const plans = {
 sro:['join','s52 s47 s48 s56 funds s55','nuzhno-li-sro:1 region-sro:1 stoimost-sro:1,3 specialisty-dlya-sro:1',[
 ['region-sro',2,'Как действовать, если в регионе нет подходящей строительной СРО?'],
 ['nuzhno-li-sro',6,'Можно ли применять строительный порог к разработке проекта?'],
 ['stoimost-sro',4,'Почему после оплаты вступления приходит ещё один счёт?'],
 ['reestr-sro',1,'Где проверить членство будущего партнёра?']]],
 builders:['join','s52 s56 funds s58 s55','nuzhno-li-sro:1,2 urovni-sro:1,3 stoimost-sro:3 specialisty-dlya-sro:1',[
 ['nuzhno-li-sro',5,'Чем два договора по 6 млн отличаются от одного на 12 млн?'],
 ['region-sro',4,'Как поступить при смене адреса во время вступления?'],
 ['urovni-sro',6,'Какие данные понадобятся для пересчёта уровня?'],
 ['uvedomlenie-sro',4,'Что проверить после подписания допсоглашения?']]],
 design:['join','s48 s55 s56 funds nopriz','proekt-sro:1,2,3 stoimost-sro:1 specialisty-dlya-sro:1 proverka-nrs:6',[
 ['proekt-sro',4,'Как отразить авторское сопровождение в договоре?'],
 ['proverka-nrs',10,'Как учитывать инженера с записями в двух реестрах?'],
 ['izyskaniya-sro',3,'Кто отвечает за изыскания, если их заказывает застройщик?'],
 ['specialisty-dlya-sro',5,'Можно ли учитывать сотрудника из другого общества группы?']]],
 survey:['join','s47 s48 s55 funds nopriz','izyskaniya-sro:1,2,3 stoimost-sro:1 specialisty-dlya-sro:1,2',[
 ['izyskaniya-sro',4,'Что изменится, если расширяют площадку после начала проектирования?'],
 ['proverka-nrs',7,'Какие сведения остаются за пределами записи НРС?'],
 ['nuzhno-li-sro',6,'Влияет ли небольшая цена изысканий на требование о членстве?'],
 ['uvedomlenie-sro',1,'Какие события нужно сообщать СРО после вступления?']]],
 audit:['control','s55 s58 rg nrs','uvedomlenie-sro:1,2 specialisty-dlya-sro:2,3,4 reestr-sro:2',[
 ['uvedomlenie-sro',3,'Нужно ли сообщать то, что уже есть в открытом доступе?'],
 ['reestr-sro',4,'Как сформулировать запрос об уровне ответственности?'],
 ['specialisty-dlya-sro',8,'Как избежать подмены актуальной версии документа старой копией?'],
 ['specialisty-dlya-sro',5,'Как проверить перевод сотрудника между компаниями?']]],
 nrs:['staff','nrs s55 nostroy nopriz nark','proverka-nrs:2,3,4 specialisty-dlya-sro:1,3 stazh-nrs:1',[
 ['proverka-nrs',5,'Как поступить, если сведения при поиске расходятся?'],
 ['proverka-nrs',7,'Заменяет ли запись в НРС кадровые документы?'],
 ['proverka-nrs',10,'Можно ли использовать две записи одного инженера?'],
 ['specialisty-dlya-sro',6,'Как проверить документы без лишних копий?']]],
 nostroy:['staff','nrs nostroy s55 nok','stazh-nrs:1,2,3,4 proverka-nrs:4 dokumenty-nok:1',[
 ['proverka-nrs',8,'Как запросить уточнение по записи у инженера?'],
 ['vybor-cok',2,'Где проверить полномочия экзаменационного центра?'],
 ['dokumenty-nok',3,'Можно ли рассчитывать на результат экзамена через неделю?'],
 ['specialisty-dlya-sro',3,'Как отразить замену инженера в штате?']]],
 nopriz:['staff','nrs s47 s48 nopriz nok','proverka-nrs:2,6,10 stazh-nrs:1,2 vybor-cok:1,2',[
 ['stazh-nrs',4,'Чем подтвердить должность за пропущенный период?'],
 ['proverka-nrs',9,'Когда работодателю обновлять результаты поиска?'],
 ['proverka-nrs',8,'Как уточнить профиль записи у самого специалиста?'],
 ['dokumenty-nok',1,'Что входит в комплект для экзамена?']]],
 nok:['exam','nok nok2 nark nrs','vybor-cok:2,3,4 dokumenty-nok:1,2,4 rezultat-nok:2',[
 ['dokumenty-nok',3,'Успеет ли сотрудник получить результат к закупке через неделю?'],
 ['rezultat-nok',1,'Что сохранить после получения заключения?'],
 ['rezultat-nok',4,'Как описать спорный момент экзамена в жалобе?'],
 ['rezultat-nok',3,'Как изменить подготовку перед повторным экзаменом?']]],
 licenses:['license','m1 mk','raboty-mchs:1,2,4 raboty-heritage:1,2,3',[
 ['raboty-mchs',3,'Как запросить у подрядчика подтверждение права на монтаж?'],
 ['raboty-heritage',4,'Что делать с общей формулировкой в смете на памятник?']]],
 mchs:['license','m1','raboty-mchs:1,2,4',[
 ['raboty-mchs',3,'Как заказчику запросить подтверждение у исполнителя?']]],
 heritage:['license','mk','raboty-heritage:1,2,3',[
 ['raboty-heritage',4,'Как уточнить слишком общее описание работ на объекте?']]],
 fkr:['selection','fkr s55 s58','otbor-fkr:2 specialisty-na-tender:2 opyt-fkr:1,2 otkaz-fkr:1 reestr-fkr:1',[
 ['zapros-fkr',1,'Когда направлять запрос о разъяснении документации?'],
 ['specialisty-na-tender',7,'Как подтвердить нового сотрудника, если в отчёте его ещё нет?'],
 ['otkaz-fkr',2,'Чем грозит отсутствие части акта в загруженном комплекте?'],
 ['reestr-fkr',3,'Как поступить при расхождении реестра с протоколом?']]],
 tender:['bid','p43 p44 p45 p96','sostav-zayavki:1,2,3 obespechenie-zayavki:1,2,4 proverka-garantii:1',[
 ['sostav-zayavki',4,'Можно ли повторно использовать заявку при переобъявлении закупки?'],
 ['obespechenie-zayavki',3,'Что проверить перед участием в параллельных торгах?'],
 ['proverka-garantii',4,'Как поступить при замечании заказчика к гарантии?'],
 ['ispolnenie-kontrakta',2,'Как пересмотреть срок гарантии при переносе работ?']]],
 guarantee:['bank','p44 p45 p96','obespechenie-zayavki:1,2,4 proverka-garantii:1,2 ispolnenie-kontrakta:1,2',[
 ['proverka-garantii',3,'Что сверить после выпуска независимой гарантии?'],
 ['proverka-garantii',4,'Как реагировать на замечание заказчика?'],
 ['obespechenie-zayavki',3,'Когда пересматривать способ обеспечения заявки?'],
 ['ispolnenie-kontrakta',4,'Какие даты передать финансовому отделу?']]],
 dispute:['claims','g716 g743 g753 g746','dopraboty:1,2 preduprezhdenie-podryadchika:1 priemka-rabot:1,2 oplata-rabot:1,2',[
 ['dopraboty',3,'Что делать, если заказчик молчит о дополнительных работах?'],
 ['preduprezhdenie-podryadchika',4,'Хватит ли фотографии для подтверждения препятствия?'],
 ['priemka-rabot',3,'Какое значение имеет односторонний акт?'],
 ['oplata-rabot',4,'Как запросить сверку по нескольким актам?']]],
 uae:['uae','','',[]]
}
