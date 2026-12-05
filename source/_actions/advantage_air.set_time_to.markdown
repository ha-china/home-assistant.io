---
title: "设置定时时间"
action: advantage_air.set_time_to
domain: advantage_air
description: "设置用于开启或关闭 Advantage Air 系统的倒计时定时器。"
---

使用此动作设置倒计时定时器，让您的 Advantage Air 系统在设定的分钟数后开启或关闭。您需要指定相关的定时器传感器实体，即“定时开启”（time to on）或“定时关闭”（time to off）传感器，并设置系统从现在起多少分钟后进行切换。

这在自动化中非常实用，例如，可以在所有人上床睡觉后的设定时间自动关闭空调。

{% include actions/ui_header.md %}

要从自动化或脚本中设置定时器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在创建新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择一个“定时开启”或“定时关闭”传感器。
6. 在该目标显示的动作中，选择 **设置定时时间**。
7. 设置系统切换前的 **分钟数**。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Minutes:
  description: 从现在起直到系统开启或关闭的分钟数。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `advantage_air.set_time_to`。一个基本示例如下：

{% example %}
action: |
  action: advantage_air.set_time_to
  target:
    entity_id: sensor.living_room_time_to_off
  data:
    minutes: 30
{% endexample %}

这将在 30 分钟后关闭系统。

### YAML 中的选项

{% options_yaml %}
minutes:
  description: >
    从现在起直到系统开启或关闭的分钟数，
    取值范围为 0 到 1440。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="sensor" %}

## 了解更多

- 指定“定时开启”传感器以安排系统开启，或指定“定时关闭”传感器以安排系统关闭。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在所有人离开家 30 分钟后关闭 HVAC

当最后一个人离开家的地理位置区域（zone）时，将“定时关闭”定时器设置为 30 分钟。这为可能很快返回的人留出了短暂的缓冲时间，同时确保系统不会在无人的房子里无限期运行。

- **触发器**：状态改变
  - **实体**：Home
  - **到**：0
- **条件**：非
  - **条件**：状态
    - **实体**：My hvac thermostat
    - **状态**：Off
- **动作**：Advantage Air：设置定时时间
  - **实体 ID**：`sensor.myair_time_to_off`
  - **分钟数**：`30` 分钟

{% details "家中无人时关闭 HVAC 的 YAML 示例" %}

{% example %}
automation: |
  alias: "Set HVAC to turn off 30 minutes after everyone leaves"
  triggers:
    - trigger: state
      entity_id: zone.home
      to: "0"
  conditions:
    - condition: not
      conditions:
        - condition: state
          entity_id: climate.my_hvac
          state: "off"
  actions:
    - action: advantage_air.set_time_to
      data:
        entity_id: sensor.myair_time_to_off
        minutes: 30
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
