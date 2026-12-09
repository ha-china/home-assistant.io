---
type: card
title: "日期卡片"
sidebar_label: 日期
description: "日期卡片以多种格式和尺寸显示当前日期。"
related:
  - docs: /docs/configuration/basic/
    title: 设置您的时区
---

日期卡片以多种格式、尺寸和时区显示当前日期。它与用作每日概览或壁挂式显示屏的仪表盘上的[时钟卡片](/home-assistant/dashboards/clock/)搭配使用效果很好。

<p class='img'>
<img src='/home-assistant/images/dashboards/date_card_large.png' alt='日期卡片截图'>
日期卡片截图
</p>

此卡片的所有选项都可以通过用户界面进行配置。

{% include dashboard/edit_dashboard.md %}

## 卡片设置

{% configuration %}
title:
  description: 在卡片顶部添加标题。
  type: string
  required: false
date_size:
  description: 调整文本大小，使其适用于更多不同类型的仪表盘。默认为 small。
  type: list
  required: false
  default: small
  keys:
    small:
      description: 小号日期。
    medium:
      description: 中号日期。
    large:
      description: 大号日期。
date_format:
  description: "设置日期的显示方式，可以是预设格式，也可以是日期部分的列表。如果留空，卡片将显示星期、日和月，例如 Monday 10 August。可用预设和部分请参见[日期格式化](#formatting-the-date)。"
  type: [string, list]
  required: false
no_background:
  description: 移除日期卡片的背景。
  type: boolean
  required: false
  default: false
time_zone:
  description: 在单个卡片级别更改日期使用的时区。默认使用用户配置文件中的设置。
  type: string
  required: false
{% endconfiguration %}

### 日期格式化

使用 `date_format` 选择日期的显示方式。将其设置为以下预设之一，这些预设遵循您语言的日期格式：

- `short`：简短的数字日期，例如 8/10/26。
- `medium`：带有缩写月份名称的日期，例如 Aug 10, 2026。
- `long`：带有完整月份名称的日期，例如 August 10, 2026。
- `full`：带有星期和完整月份名称的日期，例如 Monday, August 10, 2026。
- `iso`：[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) 日期，始终为年-月-日，例如 2026-08-10。

以上示例为英语（美国）格式。其他语言会以自己的方式排列和标注这些预设的标点，但 `iso` 除外，它始终相同。

要使用自定义格式，请将 `date_format` 设置为您想要显示的部分的列表，按您想要的顺序排列。可从以下部分中选择：

- 星期：
  - `weekday-short`：简短的星期名称，例如 Mon。
  - `weekday-long`：完整的星期名称，例如 Monday。
- 日：
  - `day-numeric`：月份中的日期，例如 5。
  - `day-2-digit`：带前导零的月份中的日期，例如 05。
- 月：
  - `month-short`：缩写的月份名称，例如 Aug。
  - `month-long`：完整的月份名称，例如 August。
  - `month-numeric`：月份数字，例如 8。
  - `month-2-digit`：带前导零的月份数字，例如 08。
- 年：
  - `year-2-digit`：年份的后两位数字，例如 26。
  - `year-numeric`：完整年份，例如 2026。
- 分隔符：
  - `separator-dash`：在部分之间添加短横线（`-`）。
  - `separator-slash`：在部分之间添加斜杠（`/`）。
  - `separator-dot`：在部分之间添加点（`.`）。
  - `separator-comma`：在部分之间添加逗号和空格（`, `）。
  - `separator-new-line`：开始新的一行。

各部分按您添加的顺序显示。两个非分隔符的部分之间会自动添加空格，因此只有当您想要不同的标点符号（例如以斜杠分隔的日期）时，才需要添加分隔符。

在卡片编辑器中，选择 **Custom** 来构建您自己的格式。如果之前选择了某个预设，自定义格式将从该预设的部分开始。

### 示例

基本示例：

```yaml
type: date
```

<p class='img'>
<img src='/home-assistant/images/dashboards/date_card_default.png' alt='基本日期卡片截图'>
基本日期卡片截图
</p>

带标题的较大日期卡片，适用于平板电脑或壁挂式仪表盘：

```yaml
type: date
title: Today
date_size: large
```

<p class='img'>
<img src='/home-assistant/images/dashboards/date_card_large.png' alt='带标题的大号日期卡片截图'>
带标题的大号日期卡片截图
</p>

使用完整日期预设的日期卡片：

```yaml
type: date
date_format: full
```

格式化为日/月/年的日期卡片：

```yaml
type: date
date_format:
  - day-2-digit
  - separator-slash
  - month-2-digit
  - separator-slash
  - year-numeric
```

<p class='img'>
<img src='/home-assistant/images/dashboards/date_card_format_dmy.png' alt='显示日/月/年格式日期的日期卡片截图'>
显示日/月/年格式日期的日期卡片截图
</p>

无背景、显示不同时区的日期卡片：

```yaml
type: date
title: Tokyo
time_zone: Asia/Tokyo
no_background: true
```

<p class='img'>
<img src='/home-assistant/images/dashboards/date_card_tokyo.png' alt='无背景、显示东京日期的日期卡片截图'>
无背景、显示东京日期的日期卡片截图
</p>
