---
title: "灯已关闭"
condition: light.is_off
domain: light
description: "测试一个或多个灯是否处于关闭状态。"
related_conditions:
  - light.is_on
  - light.is_brightness
---

当灯的{% term entity %}当前处于关闭状态时，**灯已关闭**条件通过。使用它可以限制自动化，使其仅在特定灯（或所有目标灯）已经熄灭时才运行。

当目标为多个灯时，该条件的**行为**选项控制检查结果的组合方式。你可以要求任意一个目标灯处于关闭状态，也可以要求所有灯都处于关闭状态。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**灯已关闭**。
5. 在**目标**下，选择灯实体、区域、楼层或标签。
6. 在**条件通过条件**下，选择**任意**或**全部**。
7. 选择**保存**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个灯时，控制结果的组合方式。选择**任意**表示只要至少一个目标灯处于关闭状态即通过，选择**全部**表示只有所有目标灯都处于关闭状态才通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `light.is_off`。一个基本示例如下：

{% example %}
condition: |
  condition: light.is_off
  target:
    entity_id: light.bedroom
{% endexample %}

当卧室灯当前处于关闭状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个灯时，控制结果的组合方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
{% endoptions_yaml %}

{% include conditions/targets.md %}

## 了解更多

{% include conditions/unavailable_targets.md entities="lights" %}
- 若要改为在灯处于开启状态时限制自动化，请使用[灯已开启](/home-assistant/conditions/light.is_on/)。
- 与[灯已关闭](/home-assistant/triggers/light.turned_off/)触发器配合使用，仅在灯切换到关闭状态时作出反应。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅当卧室仍然黑暗时才运行晨间唤醒

在工作日的 07:00 启动晨间唤醒流程，但仅当卧室灯仍然关闭时才执行。如果你已经醒来，则跳过该流程。

- **触发器**：时间：07:00
- **条件**：时间
  - **星期几**：星期一、星期二、星期三、星期四、星期五
- **条件**：灯已关闭
- **目标**：卧室灯
- **条件通过条件**：全部
- **动作**：脚本：晨间唤醒

{% details "YAML example for a gated morning wake-up" %}

{% example %}
automation: |
  alias: "Morning wake-up only if bedroom dark"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
    - condition: light.is_off
      target:
        entity_id: light.bedroom
      options:
        behavior: all
  actions:
    - action: script.morning_wake_up
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
