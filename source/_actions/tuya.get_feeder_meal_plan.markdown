---
title: "获取喂食器喂食计划数据"
action: tuya.get_feeder_meal_plan
domain: tuya
response: required
description: "从 Tuya 宠物喂食器中检索喂食计划。"
related_actions:
  - tuya.set_feeder_meal_plan
---

使用此动作读取 Tuya 宠物喂食器的喂食计划。一个常见用途是在修改之前先查看当前计划，以便在现有计划的基础上构建新的计划。

{% include actions/ui_header.md %}

要在自动化或脚本中获取喂食器喂食计划：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Tuya: Get feeder meal plan data**。
6. 将 **Device** 设置为您想要读取的 Tuya 喂食器。
7. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要从中读取喂食计划的 Tuya 喂食器。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `tuya.get_feeder_meal_plan`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: tuya.get_feeder_meal_plan
  data:
    device_id: 1234567890abcdef1234567890abcdef
  response_variable: feeder_plan
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要从中读取喂食计划的 Tuya 喂食器。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

此动作在 `meal_plan` 字段中返回喂食器的喂食计划。喂食计划是一个定时喂食列表，每项包含以下内容：

- `days`：喂食执行的星期几。
- `time`：喂食执行的时间，格式为 `HH:MM`。
- `portion`：出粮的分量。
- `enabled`：该定时喂食是否处于启用状态。

## 注意事项

- 只有支持喂食计划的 Tuya 喂食器才能使用此动作。对于其他设备，此动作会报告不支持喂食计划。

{% include actions/stuck.md %}

{% include actions/related.md %}
