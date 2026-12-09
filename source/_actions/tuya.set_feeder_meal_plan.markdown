---
title: "设置喂食器喂食计划数据"
action: tuya.set_feeder_meal_plan
domain: tuya
description: "设置涂鸦（Tuya）宠物喂食器上的喂食计划。"
related_actions:
  - tuya.get_feeder_meal_plan
---

使用此动作设置涂鸦（Tuya）宠物喂食器上的喂食计划。你需要提供一个或多个定时喂食，每个喂食包含星期几、时间、份量以及是否启用。一个常见用途是通过自动化调整喂食时间和份量，例如在周末稍微提前喂食。

你提供的喂食计划会替换喂食器当前的计划，因此请包含你想要保留的每一次喂食。

{% include actions/ui_header.md %}

要在自动化或脚本中设置喂食器喂食计划：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Tuya: Set feeder meal plan data**。
6. 将 **设备** 设置为你想要管理的涂鸦喂食器。
7. 在 **喂食计划** 下，添加一个或多个喂食，每个喂食包含其星期几、时间、份量以及是否启用。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Device:
  description: 要设置喂食计划的涂鸦喂食器。
Meal plan:
  description: 一个或多个定时喂食。对于每个喂食，设置星期几、时间、份量以及是否启用。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `tuya.set_feeder_meal_plan`。一个基本示例如下：

{% example %}
action: |
  action: tuya.set_feeder_meal_plan
  data:
    device_id: 1234567890abcdef1234567890abcdef
    meal_plan:
      - days:
          - monday
          - tuesday
          - wednesday
          - thursday
          - friday
        time: "08:00"
        portion: 2
        enabled: true
      - days:
          - saturday
          - sunday
        time: "09:30"
        portion: 3
        enabled: true
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要设置喂食计划的涂鸦喂食器。
  required: true
  type: string
meal_plan:
  description: 要应用到喂食器的定时喂食列表。
  required: true
  type: list
{% endoptions_yaml %}

`meal_plan` 列表中的每个喂食接受以下内容：

- `days`（可选，列表）：喂食运行的星期几，使用小写，例如 `monday`。省略则每天运行。
- `time`（必填，字符串）：喂食运行的时间，格式为 `HH:MM`。请始终给此值加引号，以便将其读取为文本。
- `portion`（必填，整数）：要出粮的份量。
- `enabled`（必填，布尔值）：该定时喂食是否处于活动状态。

## 注意事项

- 你设置的喂食计划会替换喂食器当前的计划。请包含你想要保留的每一次喂食，而不仅仅是你正在更改的那些。
- 要先读取当前计划，请使用 [获取喂食器喂食计划数据](/home-assistant/actions/tuya.get_feeder_meal_plan/) 动作。

{% include actions/stuck.md %}

{% include actions/related.md %}
