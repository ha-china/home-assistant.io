---
type: card
title: "时钟卡片"
sidebar_label: 时钟
description: "时钟卡片以多种格式和尺寸显示当前时间。"
related:
  - docs: /docs/configuration/basic/
    title: 设置您的时区
---

时钟卡片以多种格式、尺寸和时区显示当前时间。

<p class='img'>
<img src='/images/dashboards/clock_card_large.png' alt='时钟卡片截图'>
时钟卡片截图
</p>

此卡片的所有选项都可以通过用户界面进行配置。

{% include dashboard/edit_dashboard.md %}

## 卡片设置

{% configuration %}
title:
  description: 在卡片顶部添加标题
  type: string
  required: false
clock_style:
  description: 允许时钟以数字或模拟样式显示。默认为数字样式。
  type: list
  required: false
  default: digital
  keys:
    digital:
      description: 数字时钟样式。
    analog:
      description: 模拟时钟样式。
clock_size:
  description: 调整文本大小，以便在不同类型的仪表盘中获得更广泛的使用。默认为小号。
  type: list
  required: false
  default: small
  keys:
    small:
      description: 小号时钟尺寸。
    medium:
      description: 中号时钟尺寸。
    large:
      description: 大号时钟尺寸。
show_seconds:
  description: 在时钟旁边显示秒，前提是时间格式为 12 小时制。
  type: boolean
  required: false
  default: false
no_background:
  description: 移除时钟卡片的背景。
  type: boolean
  required: false
  default: false
time_format:
  description: 允许在单个卡片级别更改时间格式。默认使用用户配置文件设置。
  type: string
  required: false
time_zone:
  description: 允许在单个卡片级别更改时间所使用的时区。默认使用用户配置文件设置。
  type: string
  required: false
date_format:
  description: "在时间旁显示日期，可以是预设格式，也可以是日期部分的列表。如果留空，则不显示日期。可用预设和日期部分请参阅日期卡片页面上的[日期格式化](/dashboards/date/#formatting-the-date)。"
  type: [string, list]
  required: false
analog_options:
  description: 使用模拟时钟样式时，可用于配置时钟的外观。
  type: map
  required: false
  keys:
    border:
      description: 在表盘周围显示边框。默认为 false。
      type: boolean
      required: false
      default: false
    ticks:
      description: 在表盘上显示刻度（索引）。默认为小时。
      type: list
      required: false
      default: hour
      keys:
        none:
          description: 不显示刻度。
        quarter:
          description: 显示一刻钟刻度。
        hour:
          description: 显示小时刻度。
        minute:
          description: 显示分钟刻度。
{% endconfiguration %}

### 示例

基本示例：

```yaml
type: clock
```

<p class='img'>
<img src='/images/dashboards/clock_card_default.png' alt='基本时钟卡片截图'>
基本时钟卡片截图
</p>

适用于平板仪表盘的较大时钟卡片示例：

```yaml
type: clock
clock_size: large
time_format: "12"
show_seconds: true
```

<p class='img'>
<img src='/images/dashboards/clock_card_large.png' alt='大号 12 小时制时钟卡片截图，显示上午/下午和秒'>
大号 12 小时制时钟卡片截图，显示上午/下午和秒
</p>

更适合桌面仪表盘的中号时钟卡片：

```yaml
type: clock
clock_size: medium
time_format: "12"
show_seconds: false
```

<p class='img'>
<img src='/images/dashboards/clock_card_medium.png' alt='中号 12 小时制时钟截图，显示上午/下午'>
中号 12 小时制时钟截图，显示上午/下午
</p>

使用伦敦时区并带有标题的中号 24 小时制时钟

```yaml
type: clock
clock_size: medium
time_zone: Europe/London
title: London 💂

```

<p class='img'>
<img src='/images/dashboards/clock_card_london.png' alt='位于伦敦、带有标题的中号 24 小时制时钟截图，显示秒'>
位于伦敦、带有标题的中号 24 小时制时钟截图，显示秒
</p>

使用纽约时区并带有标题的中号 12 小时制时钟

```yaml
type: clock
clock_size: medium
time_format: "12"
time_zone: America/New_York
title: New York 🦅

```

<p class='img'>
<img src='/images/dashboards/clock_card_new_york.png' alt='位于纽约、带有标题的中号 12 小时制时钟截图，显示上午/下午和秒'>
位于纽约、带有标题的中号 12 小时制时钟截图，显示上午/下午和秒
</p>

使用长日期预设、在时间下方显示日期的中号时钟：

```yaml
type: clock
clock_size: medium
date_format: long
```

无边框并显示小时刻度的模拟时钟：

```yaml
type: clock
clock_style: analog
clock_size: medium
analog_options:
  border: false
  ticks: hour
```

<p class='img'>
<img src='/images/dashboards/clock_card_analog_hour_ticks.png' alt='中号模拟时钟和小时刻度截图'>
中号模拟时钟和小时刻度截图
</p>

带边框、显示分钟刻度和秒的模拟时钟：

```yaml
type: clock
clock_style: analog
clock_size: medium
show_seconds: true
analog_options:
  border: true
  ticks: minute
```

<p class='img'>
<img src='/images/dashboards/clock_card_analog_minute_ticks_border.png' alt='中号模拟时钟和分钟刻度截图，显示秒'>
中号模拟时钟和分钟刻度截图，显示秒
</p>

带标题、无刻度、有边框并显示秒的模拟时钟：

```yaml
type: clock
clock_style: analog
clock_size: medium
show_seconds: true
analog_options:
  border: true
  ticks: none
title: Mountain Time
```

<p class='img'>
<img src='/images/dashboards/clock_card_analog_no_ticks_border_title_mountain_time.png' alt='带有标题、无刻度、有边框并显示秒的中号模拟时钟截图'>
带有标题、无刻度、有边框并显示秒的中号模拟时钟截图
</p>
