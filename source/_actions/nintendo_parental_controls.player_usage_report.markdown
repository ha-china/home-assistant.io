---
title: "获取玩家使用报告"
action: nintendo_parental_controls.player_usage_report
domain: nintendo_parental_controls
description: "获取设备上某位玩家当天的应用程序使用详情。"
related_actions:
  - nintendo_parental_controls.device_usage_report
  - nintendo_parental_controls.player_usage_report
---

**Nintendo Switch 家长控制：获取玩家使用报告**动作会检索某位玩家当天在指定的 Nintendo Switch 设备上使用了哪些 Nintendo 应用程序，以及使用了多长时间。

此动作会返回包含该玩家应用程序使用情况的响应数据。要一次性获取设备上所有玩家的使用情况，请使用[获取设备使用报告](/home-assistant/actions/nintendo_parental_controls.device_usage_report/)。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、实体或标签。而是通过**设备**选项选择 Nintendo Switch，并通过**玩家**选项选择玩家。

{% include actions/ui_header.md %}

要在自动化或脚本中检索玩家使用报告：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Nintendo Switch 家长控制：获取玩家使用报告**。
6. 选择**设备**。
7. 在**玩家**下，选择该玩家的屏幕使用时间传感器，例如 **Alex used screen time**。
8. 在**响应变量**字段中，输入一个名称来存储结果，例如 `player_report`。
9. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要获取玩家使用详情的设备 ID。
Player:
  description: "要获取使用情况的玩家实体。这是该玩家在此设备上的屏幕使用时间传感器。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `nintendo_parental_controls.player_usage_report`。由于此动作会返回数据，因此需要提供 `response_variable` 来捕获输出：

{% example %}
action: |
  action: nintendo_parental_controls.player_usage_report
  data:
    device_id: 1b4a46c6d0f3406c80d275f5b0c6483b
    entity_id: sensor.example_player_used_screen_time
  response_variable: player_report
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要获取玩家使用详情的设备 ID。
  required: true
  type: string
entity_id:
  description: >
    要获取使用情况的玩家实体。这是该玩家在此设备上的屏幕使用时间传感器。任何其他实体或其他设备上的玩家都会返回错误。
  required: true
  type: string
{% endoptions_yaml %}

### 响应数据

此动作返回该玩家当天玩过的应用程序。`playing_time` 以分钟为单位，当应用程序在家长控制的允许列表中时，`whitelisted` 为 `true`：

```json
{
  "apps": [
    {
      "name": "Super Mario Odyssey",
      "playing_time": 45,
      "image": "https://example.com/image.png",
      "whitelisted": true
    }
  ]
}
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
