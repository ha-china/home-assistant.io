---
title: 发送信息技能命令
action: alexa_devices.send_info_skill
domain: alexa_devices
description: "运行 Alexa 内置的信息技能，例如日期、天气或笑话。"
related_actions:
  - alexa_devices.send_text_command
  - alexa_devices.send_sound
---

通过此动作，您可以在设备上运行 Alexa 的内置信息技能之一。这些是 Alexa 可以给出的简短日常回复，例如日期、时间、天气预报、快讯简报或笑话。

在自动化中使用它，让设备在合适的时刻播报有用的信息，例如在晨间例程中播报天气概况。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 新建一个。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Alexa Devices: Send info skill command**。
6. 选择应运行该信息技能的设备。
7. 在 **Alexa info skill command** 字段中，选择您要运行的信息技能。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Device:
  description: 应运行该信息技能的 Alexa 设备。
Alexa info skill command:
  description: 要运行的信息技能，例如日期、时间、天气、快讯简报或笑话。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `alexa_devices.send_info_skill`。一个基本示例如下：

{% example %}
action: |
  action: alexa_devices.send_info_skill
  data:
    device_id: 037d79c1af96c67ba57ebcae560fb18e
    info_skill: weather
{% endexample %}

这会让所选的 Alexa 设备播报天气预报。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 应运行该信息技能的 Alexa 设备的 ID。
  required: true
  type: string
info_skill:
  description: >
    要运行的信息技能，例如 `weather`、`date`、`time`、`flash_briefing` 或 `tell_joke`。界面会以友好的名称列出可用的信息技能。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 信息技能涵盖 Alexa 的内置日常回复，例如 `date`、`time`、`weather`、`traffic`、`national_news`、`flash_briefing`、`fun_fact` 和 `tell_joke`。
- 对于此集合之外的内容，请使用[发送文本命令](/home-assistant/actions/alexa_devices.send_text_command/)动作以文本形式发送请求。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在晨间例程中播报天气

让 Alexa 设备在您的晨间例程开始时播报天气预报。

- **触发器**：时间
  - **时间**：`07:00`
- **动作**：Alexa Devices: Send info skill command

{% details "晨间天气播报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Read the weather in the morning"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: alexa_devices.send_info_skill
      data:
        device_id: 037d79c1af96c67ba57ebcae560fb18e
        info_skill: weather
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
