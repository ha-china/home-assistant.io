---
title: "命令"
action: webostv.command
domain: webostv
response: optional
description: "向 LG webOS 电视发送通用命令。"
related_actions:
  - webostv.button
  - webostv.select_sound_output
---

使用此动作向您的 LG webOS 电视发送通用命令。当您想控制没有专属动作的功能时，这会非常方便，例如打开应用或调用电视上的特定端点。

您需要提供命令的端点，并在需要时提供包含额外详情的负载（payload）。已知端点的完整列表可在 [aiowebostv 端点参考](https://github.com/home-assistant-libs/aiowebostv/blob/main/aiowebostv/endpoints.py) 中找到。

{% include actions/ui_header.md %}

要从自动化或脚本发送命令：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **LG webOS TV: Command**。
6. 在 **实体** 中，选择您要控制的电视。
7. 设置 **命令**，并在需要时设置 **负载**。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Command:
  description: 要发送的命令的端点，例如 system.launcher/open。
Payload:
  description: 随命令一起发送的可选负载，以一个或多个键值对的形式提供。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `webostv.command`。一个打开网页的基本示例如下：

{% example %}
action: |
  action: webostv.command
  target:
    entity_id: media_player.lg_webos_tv
  data:
    command: "system.launcher/open"
    payload:
      target: "https://www.google.com"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
command:
  description: 要发送的命令的端点，例如 system.launcher/open。
  required: true
  type: string
payload:
  description: 随命令一起发送的可选负载，以一个或多个键值对的形式提供。
  required: false
  type: map
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" entity_type="LG webOS TV" %}

在用户界面中，此动作使用 **实体** 字段而不是目标。在那里，您可以选择一台电视。要使用设备、区域、楼层或标签作为目标，请选择动作上的三点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **在 YAML 中编辑**。

## 响应数据

{% include actions/response.md %}

响应包含来自电视的原始响应。其内容取决于您发送的命令，因此不同端点的字段会有所不同。

## 温馨提示

- 可用的端点及其负载由电视定义，而不是由 Home Assistant 定义。已知端点请参阅 [aiowebostv 端点参考](https://github.com/home-assistant-libs/aiowebostv/blob/main/aiowebostv/endpoints.py)。
- 若要模拟遥控器按键而不是发送端点，请使用 [按钮（Button）](/home-assistant/actions/webostv.button/) 动作。

{% include actions/stuck.md %}

{% include actions/related.md %}
