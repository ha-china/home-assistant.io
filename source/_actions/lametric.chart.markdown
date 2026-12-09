---
title: "显示图表"
action: lametric.chart
domain: lametric
description: "在 LaMetric 设备上显示由一组数值数据点组成的图表。"
related_actions:
  - lametric.message
---

**LaMetric: 显示图表**动作将一组数字绘制为 LaMetric 设备上的一个小图表。它非常适合一目了然地展示趋势，例如最近的能耗、温度，或家中的任何其他数值。

{% include actions/ui_header.md %}

要在自动化或脚本中显示图表：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **LaMetric: 显示图表**。
6. 选择要在其上显示图表的 LaMetric 设备。
7. 在**数据**字段中输入要绘制的数据点。
8. _可选_：设置声音、声音重复次数、循环次数、图标类型和优先级。
9. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要在其上显示图表的 LaMetric 设备。
Data:
  description: "要绘制的数据点列表，以数字表示。例如，`[1, 2, 3, 2, 1]`。"
Sound:
  description: "要播放的通知声音。完整列表请参见[通知声音](/home-assistant/integrations/lametric/#notification-sounds)。"
  required: false
Custom sound:
  description: "用于替代内置声音播放的 MP3 文件：从您的媒体中选择一个，或输入其 URL。当同时选择了声音时，在无法获取该文件时会播放所选声音。"
  required: false
Cycles:
  description: "图表显示的次数。设置为 0 可使其一直显示在屏幕上，直到被关闭。"
  required: false
Repeat:
  description: "图表伴随声音播放的次数。设置为 0 可持续播放，直到通知被关闭。不适用于从 URL 获取的声音。"
  required: false
Icon type:
  description: "要显示的图标类型，用于指示通知的性质。可选 none、info 或 alert。"
  required: false
Priority:
  description: "通知的优先级。当设备以屏幕保护或 kiosk 模式运行时，仅接受 critical 通知。可选 info、warning 或 critical。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `lametric.chart`。一个基本示例如下：

{% example %}
action: |
  action: lametric.chart
  data:
    device_id: 1234567890abcdef1234567890abcdef
    data: [1, 2, 3, 2, 1]
{% endexample %}

这将在具有给定 ID 的 LaMetric 设备上绘制一个包含五个数据点的图表。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要在其上显示图表的 LaMetric 设备的 ID。
  required: true
  type: string
data:
  description: >
    要绘制的数据点列表，以数字表示。例如，`[1, 2, 3, 2, 1]`。
  required: true
  type: list
sound:
  description: >
    要播放的通知声音。完整列表请参见[通知声音](/home-assistant/integrations/lametric/#notification-sounds)。
  required: false
  type: string
sound_url:
  description: >
    用于替代内置声音播放的 MP3 文件：Home Assistant 中文件的媒体源 ID，或该文件的 URL。当同时设置了 `sound` 时，在无法获取该文件时会播放该声音。设备会自行获取该文件，因此它必须能够在网络上访问 Home Assistant 或该 URL。
  required: false
  type: string
cycles:
  description: >
    图表显示的次数。设置为 `0` 可使其一直显示在屏幕上，直到被关闭。
  required: false
  type: integer
  default: 1
repeat:
  description: >
    图表伴随声音播放的次数。设置为 `0` 可持续播放，直到通知被关闭。不适用于从 URL 获取的声音。
  required: false
  type: integer
  default: 1
icon_type:
  description: >
    要显示的图标类型，用于指示通知的性质。可选 `none`、`info` 或 `alert`。
  required: false
  type: string
  default: none
priority:
  description: >
    通知的优先级。当设备以屏幕保护或 kiosk 模式运行时，仅接受 `critical` 通知。可选 `info`、`warning` 或 `critical`。
  required: false
  type: string
  default: info
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：每 10 分钟显示一次温度图表

按计划在 LaMetric 设备上绘制最近几次温度读数。

- **触发器**：时间模式：每 10 分钟
- **动作**：LaMetric: 显示图表
  - **设备**：LaMetric TIME
  - **数据**：`[18, 19, 20, 21, 20, 19]`
  - **优先级**：info

{% details "温度图表的 YAML 示例" %}

{% example %}
automation: |
  alias: "Show temperature chart on LaMetric"
  triggers:
    - trigger: time_pattern
      minutes: "/10"
  actions:
    - action: lametric.chart
      data:
        device_id: 1234567890abcdef1234567890abcdef
        data: [18, 19, 20, 21, 20, 19]
        priority: info
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
