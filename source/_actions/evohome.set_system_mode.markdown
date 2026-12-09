---
title: "设置系统模式"
action: evohome.set_system_mode
domain: evohome
description: "设置 Evohome 系统模式，可以无限期生效，也可以设定一段时间，到期后自动恢复为 Auto。"
related_actions:
  - evohome.set_zone_override
  - evohome.set_dhw_override
---

使用此动作可将您的 Evohome 系统切换到其他模式，例如外出度假时使用 **Away**，或使用 **AutoWithEco** 让温度稍微降低运行。您可以将模式设置为无限期生效，也可以设定一段时间，到期后系统会自动恢复为 **Auto**。

这是 Evohome 原生的设置限时模式的方式，例如外出三天而不是无限期外出。并非每个系统都支持所有模式。

{% include actions/ui_header.md %}

要从自动化或脚本中设置系统模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在创建新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您的 Evohome 控制器的 climate 实体。
6. 在该目标显示的动作中，选择 **设置系统模式**。
7. 选择您想要的 **模式**，并可选择设置 **周期** 或 **时长**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Mode:
  description: 要设置的系统模式，例如 Auto、AutoWithEco、Away、Custom、DayOff 或 HeatingOff。
Period:
  description: 以天为单位的时间周期，仅用于 Away、DayOff 或 Custom 模式。系统会在午夜恢复为 Auto，今天算作第一天，最多 99 天。
  required: false
Duration:
  description: 以小时为单位的时长，仅用于 AutoWithEco 模式，最多 24 小时。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `evohome.set_system_mode`。一个基本示例如下：

{% example %}
action: |
  action: evohome.set_system_mode
  target:
    entity_id: climate.my_home
  data:
    mode: AutoWithEco
    duration:
      hours: 1
      minutes: 30
{% endexample %}

这会让系统以 **AutoWithEco** 模式运行一个半小时，然后恢复为 **Auto**。

要外出若干天，请使用 `period` 而不是 `duration`：

{% example %}
action: |
  action: evohome.set_system_mode
  target:
    entity_id: climate.my_home
  data:
    mode: Away
    period:
      days: 30
{% endexample %}

### YAML 中的选项

{% options_yaml %}
mode:
  description: >
    要设置的系统模式。可以是 `Auto`、`AutoWithEco`、`Away`、
    `Custom`、`DayOff` 或 `HeatingOff` 之一。
  required: true
  type: string
period:
  description: >
    以天为单位的时间周期，仅用于 `Away`、`DayOff` 或 `Custom`
    模式。系统会在午夜恢复为 `Auto`，今天算作
    第一天，最多 99 天。
  required: false
  type: map
duration:
  description: >
    以小时为单位的时长，仅用于 `AutoWithEco` 模式，最多 24 小时。
  required: false
  type: map
{% endoptions_yaml %}

{% include actions/targets.md domain="climate" %}

## 了解更多

- `period` 和 `duration` 选项不能同时使用。`duration` 用于 **AutoWithEco**，`period` 用于 **Away**、**DayOff** 或 **Custom**。**Auto** 和 **HeatingOff** 模式不接受时间。
- 目标应为控制器的 climate 实体。只有控制器才有系统模式，因此以供暖区域为目标会返回错误。
- 对于日常更改，通用的 [climate 动作](/home-assistant/integrations/climate/) 也可以使用。Evohome 原生动作提供了对限时模式的访问，在与 Amazon Alexa 或 Google Home 等第三方系统集成时非常有用。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：所有人离开时切换到 Away 模式

当最后一个人离开家时，将供暖系统切换到 **Away** 模式，使其以较低的设定点运行，直到有人回家。

- **触发器**：状态改变
  - **实体**：Home 地理位置区域
  - **到**：0
- **动作**：Honeywell Total Connect Comfort (Europe)：设置系统模式，模式为 Away
  - **目标**：My home (`climate.my_home`)

{% details "切换到 Away 模式的 YAML 示例" %}

{% example %}
automation: |
  alias: "Set Evohome to Away when everyone leaves"
  triggers:
    - trigger: state
      entity_id: zone.home
      to: "0"
  actions:
    - action: evohome.set_system_mode
      target:
        entity_id: climate.my_home
      data:
        mode: Away
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
