---
description: 在 Home Assistant 中集成犹太历（Jewish Calendar）集成的说明。
ha_release: 0.79
ha_domain: jewish_calendar
---

**犹太历（Jewish Calendar）**{% term integration %}通过多个传感器提供犹太历信息。
{% include integrations/config_flow.md %}

{% configuration_basic %}
Language:
  description: 用于希伯来字符（א' תשרי תשע"ט）或英文字符（1 Tishrei 5779）的文本传感器所使用的语言。有效选项为 `english` 和 `hebrew`。默认值为 `english`。

Diaspora:
  description: 在计算每周读经篇目和节日时，将所在位置视为流散地（חוץ לארץ）。默认情况下会将位置视为以色列（一天 Yom Tov），设置为 true 则会显示第二天的 Yom Tov。

Latitude, Longitude, Time Zone and Elevation:
  description: 允许您覆盖 Home Assistant 提供的默认位置信息以用于计算。
{% endconfiguration_basic %}

## 配置选项

该集成提供以下配置选项：

{% configuration_basic %}
Minutes before sunset for candle lighting:
  description: 日落前多少分钟被视为点烛时间。在以色列，通常为 20、30 或 40 分钟，具体取决于您所在的位置。在以色列以外，习惯上使用 18 或 24。*默认设置为 18 分钟。*

Minutes after sunset for Havdalah:
  description: 默认情况下，Havdalah 时间被视为太阳位于地平线以下 8.5 度的时刻。通过指定此偏移量，Havdalah 时间将计算为相对于日落的固定时间偏移。

Daily events to display:
  description: 选择应在每日事件日历中显示的每日事件。默认显示希伯来历日期、日出、日落和天黑。

Learning schedule to display:
  description: 选择应在学习日程日历中显示的学习日程。目前，Daf Yomi 是唯一可用的选项。

Yearly events to display:
  description: 选择应在年度事件日历中显示的年度事件。默认显示节日、每周读经篇目、点烛和 Havdalah。您还可以添加数算俄梅珥（Omer count）。
{% endconfiguration_basic %}

## 日历

**犹太历（Jewish Calendar）**{% term integration %}提供三个日历实体（entity），每个日历侧重于不同类型的犹太历事件。您可以通过集成的配置选项自定义每个日历中显示的事件类型。

### 每日事件

每日事件日历显示每天发生的基于时间的事件，例如希伯来历日期和哈拉卡（halachic）祈祷时间。可以配置以下事件类型：

- **Hebrew date**：每天的希伯来历日期（例如，“1 Tishrei 5779”）
- **Alot Hashachar**：哈拉卡黎明
- **Netz Hachama**：哈拉卡日出
- **Sof Zman Shema (Gr"A)**：根据 Gr"a 计算的诵读 Shema 的最晚时间
- **Sof Zman Shema (Mg"A)**：根据 Mg"A 计算的诵读 Shema 的最晚时间
- **Sof Zman Tefilla (Gr"A)**：根据 Gr"a 计算的 Tefilla 的最晚时间
- **Sof Zman Tefilla (Mg"A)**：根据 Mg"A 计算的 Tefilla 的最晚时间
- **Chatzot Hayom**：哈拉卡正午
- **Mincha Gedola**：Mincha 的最早时间
- **Mincha Ketana**：Mincha 的较佳时间
- **Plag Hamincha**：Plag Hamincha
- **Shkia**：日落
- **T'set Hakochavim**：天黑（夜幕降临）

默认显示希伯来历日期、日出（Netz Hachama）、日落（Shkia）和天黑（T'set Hakochavim）。

### 学习日程

学习日程日历显示每日学习日程。此日历[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)，可以通过实体设置启用。可以配置以下事件类型：

- **Daf Yomi**：根据 Daf Yomi 周期进行的每日塔木德学习页面

### 年度事件

年度事件日历显示与犹太历年相关的事件，例如节日和每周读经篇目。可以配置以下事件类型：

- **Jewish holidays**：犹太节日，包括 Rosh Hashana、Yom Kippur、Sukkot、Chanukah、Purim、Pesach、Shavuot 等
- **Torah portion**：每周读经篇目（Parshat Hashavua）
- **Omer count**：在 Pesach 和 Shavuot 之间的 49 天内每日数算俄梅珥
- **Candle lighting**：根据您的位置和配置的偏移量计算的安息日和节日点烛时间事件
- **Havdalah**：根据您的位置和配置的偏移量计算的安息日和节日 Havdalah 时间事件

默认显示节日、每周读经篇目、点烛和 Havdalah。数算俄梅珥可以通过配置选项添加。

## 传感器列表

### 数据传感器

- `date`：显示今天的希伯来历日期。
- `parshat_hashavua`：显示每周读经篇目（parshat hashavu'a - פרשת השבוע）
- `holiday`：如果是节日，则显示节日名称 _（更多信息见下文）_。
- `day_of_the_omer`：一个整数传感器，指示俄梅珥数算的第几天（1-49），如果当前不是数算俄梅珥期间则为 0。
- `daf_yomi`：显示当天的 daf yomi 页面。

### 时间传感器

*注意：由于拉比们对计算不同时间的观点各异，我们对您在宗教事务上依赖这些计算不承担任何责任。*

时间传感器的状态以 ISO8601 格式的 *UTC 时间* 表示。

- `alot_hashachar`：黎明的第一缕光（Alot Hashachar - עלות השחר）
- `talit_and_tefillin`：佩戴 tallit 和 tefillin 的最早时间（Misheyakir - משיכיר）
- `hanetz_hachama`：Shacharit 的最早时间（Hanetz Hachama - הנץ החמה）
- `latest_time_for_shma_gr_a`：根据 Gr"a 计算的诵读 Shma 的最晚时间。
- `latest_time_for_shma_mg_a`：根据 MG"A 计算的诵读 Shma 的最晚时间。
- `latest_time_for_tefilla_gr_a`：根据 Gr"a 计算的完整 shacharit 的最晚时间。
- `latest_time_for_tefilla_mg_a`：根据 MG"A 计算的完整 shacharit 的最晚时间。
- `chatzot_hayom`：一天的中点（Chatzot Hayom - חצות היום）
- `mincha_gedola`：Mincha 的最早时间（Mincha Gedola - מנחה גדולה）
- `mincha_ketana`：Mincha 的较佳最早时间（Mincha Ketana - מנחה קטנה）
- `plag_hamincha`：Plag Hamincha 的时间（פלג המנחה）
- `shkia`：日落（Shkiya - שקיעה）
- `t_set_hakochavim`：第一颗星星可见的时间（Tseit Hakochavim - צאת הכוכבים）
- `t_set_hakochavim_3_stars`：三颗星星可见的时间，主要用于 Havdalah
- `upcoming_shabbat_candle_lighting`：当前安息日（如果当前是安息日）或即将到来的安息日的点烛时间。
- `upcoming_shabbat_havdalah`：当前安息日（如果当前是安息日）或即将到来的安息日的 Havdalah 时间。如果当前是三天的节日，此值*可能*为 None（即，如果节日是周六/周日/周一，而今天是周六，则将没有 `shabbat_havdalah` 值。详情请参阅 hdate 库中的注释。）
- `upcoming_candle_lighting`：当前安息日或 Yom Tov，或即将到来的安息日或 Yom Tov 的点烛时间。例如，如果今天是周日，而 Rosh Hashana 是周一晚上至周三晚上，则此传感器报告的是周一晚上 Rosh Hashana 的点烛时间。这避免了在当前是 Yom Tov 期间触发点烛前自动化（automation）的情况。要始终获取安息日时间，请使用 `upcoming_shabbat_candle_lighting` 传感器。
- `upcoming_havdalah`：当前安息日或 Yom Tov，或即将到来的安息日或 Yom Tov 的 Havdalah 时间。例如，如果今天是周日，而 Rosh Hashana 是周一晚上至周三晚上，则此传感器报告的是周三晚上 Rosh Hashana 的 Havdalah 时间。要始终获取安息日时间，请使用 `upcoming_shabbat_havdalah` 传感器。

### 二进制传感器

- `issur_melacha_in_effect`：一个布尔传感器，指示当前是否禁止 melacha。当前是安息日或 Yom Tov 时值为 _on_，否则为 _off_。
- `erev_shabbat_hag`：一个布尔传感器，指示即将到来的是安息日或节日（Hag）。
- `motzei_shabbat_hag`：一个布尔传感器，指示安息日或节日（Hag）已经结束。

### 节日传感器

节日传感器包含 2 个属性：*type* 和 *id*。

*id* 对于自动化非常有用，因为它不依赖于语言。

在 Rosh Chodesh Tevet（它总是落在 Chanukah 期间），传感器将报告两个值："Rosh Chodesh, Chanukah"。

在以色列，在 Shvat 月 30 日，传感器将报告："Rosh Chodesh, Family day"。在 Tishrei 月 22 日，它将报告："Shmini Atzeret, Simchat Torah"。

以下是传感器已知的节日列表及其选定的类型：

| ID                   | English                    | Hebrew                | Type                      |
|----------------------|----------------------------|-----------------------|---------------------------|
| erev_rosh_hashana    | Erev Rosh Hashana          | ערב ראש השנה          | EREV_YOM_TOV              |
| rosh_hashana_i       | Rosh Hashana I             | א' ראש השנה           | YOM_TOV                   |
| rosh_hashana_ii      | Rosh Hashana II            | ב' ראש השנה           | YOM_TOV                   |
| tzom_gedaliah        | Tzom Gedaliah              | צום גדליה             | FAST_DAY                  |
| erev_yom_kippur      | Erev Yom Kippur            | עיוה"כ                | EREV_YOM_TOV              |
| yom_kippur           | Yom Kippur                 | יום הכפורים           | YOM_TOV                   |
| erev_sukkot          | Erev Sukkot                | ערב סוכות             | EREV_YOM_TOV              |
| sukkot               | Sukkot                     | סוכות                 | YOM_TOV                   |
| sukkot_ii            | Sukkot II                  | שני של סוכות          | YOM_TOV                   |
| hol_hamoed_sukkot    | Hol hamoed Sukkot          | חול המועד סוכות       | HOL_HAMOED                |
| hoshana_raba         | Hoshana Raba               | הושענא רבה            | EREV_YOM_TOV              |
| shmini_atzeret       | Shmini Atzeret             | שמיני עצרת            | YOM_TOV                   |
| simchat_torah        | Simchat Torah              | שמחת תורה             | YOM_TOV                   |
| chanukah             | Chanukah                   | חנוכה                 | MELACHA_PERMITTED_HOLIDAY |
| rabin_memorial_day   | Yitzhak Rabin memorial day | יום הזכרון ליצחק רבין | MEMORIAL_DAY              |
| asara_btevet         | Asara B'Tevet              | צום עשרה בטבת         | FAST_DAY                  |
| tu_bshvat            | Tu B'Shvat                 | ט"ו בשבט              | MINOR_HOLIDAY             |
| family_day           | Family Day                 | יום המשפחה            | ISRAEL_NATIONAL_HOLIDAY   |
| memorial_day_unknown | Memorial day for fallen whose place of burial is unknown | יום הזיכרון לחללי מערכות ישראל שמקום קבורתם לא נודע | MEMORIAL_DAY |
| taanit_esther        | Ta'anit Esther             | תענית אסתר            | FAST_DAY                  |
| purim                | Purim                      | פורים                 | MELACHA_PERMITTED_HOLIDAY |
| shushan_purim        | Shushan Purim              | שושן פורים            | MELACHA_PERMITTED_HOLIDAY |
| erev_pesach          | Erev Pesach                | ערב פסח               | EREV_YOM_TOV              |
| pesach               | Pesach                     | פסח                   | YOM_TOV                   |
| pesach_ii            | Pesach II                  | שני של פסח            | YOM_TOV                   |
| hol_hamoed_pesach    | Hol hamoed Pesach          | חול המועד פסח         | HOL_HAMOED                |
| pesach_vii           | Pesach VII                 | שביעי פסח             | YOM_TOV                   |
| pesach_viii          | Pesach VIII                | אחרון של פסח          | YOM_TOV                   |
| yom_hashoah          | Yom HaShoah                | יום השואה             | MEMORIAL_DAY              |
| yom_hazikaron        | Yom HaZikaron              | יום הזכרון            | MEMORIAL_DAY              |
| yom_haatzmaut        | Yom HaAtzma'ut             | יום העצמאות           | MODERN_HOLIDAY            |
| lag_bomer            | Lag B'Omer                 | ל"ג בעומר             | MINOR_HOLIDAY             |
| yom_yerushalayim     | Yom Yerushalayim           | יום ירושלים           | MODERN_HOLIDAY            |
| erev_shavuot         | Erev Shavuot               | ערב שבועות            | EREV_YOM_TOV              |
| shavuot              | Shavuot                    | שבועות                | YOM_TOV                   |
| shavuot_ii           | Shavuot II                 | שני של שבועות         | YOM_TOV                   |
| tzom_tammuz          | Tzom Tammuz                | צום שבעה עשר בתמוז    | FAST_DAY                  |
| zeev_zhabotinsky_day | Zeev Zhabotinsky day       | יום זאב ז'בוטינסקי    | MEMORIAL_DAY              |
| tisha_bav            | Tish'a B'Av                | תשעה באב              | FAST_DAY                  |
| tu_bav               | Tu B'Av                    | ט"ו באב               | MINOR_HOLIDAY             |
| rosh_chodesh         | Rosh Chodesh               | ראש חודש              | ROSH_CHODESH              |

{% include integrations/actions.md %}
