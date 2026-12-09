---
title: "设置 ViCare 模式"
action: vicare.set_vicare_mode
domain: vicare
description: "按照 Viessmann 的定义设置气候设备的模式。"
---

**Viessmann ViCare: 设置 ViCare 模式**动作按照 Viessmann 的定义设置气候设备的模式。

与标准的 [`climate.set_hvac_mode`](/home-assistant/integrations/climate/) 动作相比，这可以让您对供暖模式进行更细粒度的控制，因为它直接暴露了 Viessmann 的运行模式。

{% include actions/targets.md domain="climate" %}

{% include actions/ui_header.md %}

要在自动化或脚本中设置 ViCare 模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在创建新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Viessmann ViCare: 设置 ViCare 模式**。
6. 选择气候实体作为目标，然后输入 **ViCare 模式**。
7. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
ViCare mode:
  description: 新的 ViCare 模式。有关您的设备支持的值，请参阅气候实体的 `vicare_modes` 属性。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `vicare.set_vicare_mode`。一个基本示例如下：

{% example %}
action: |
  action: vicare.set_vicare_mode
  target:
    entity_id: climate.living_room
  data:
    vicare_mode: heating
{% endexample %}

这会将选定的气候设备设置为 `heating` 模式。

### YAML 中的选项

{% options_yaml %}
vicare_mode:
  description: >
    新的 ViCare 模式。有关您的设备支持的值，请参阅
    气候实体的 `vicare_modes` 属性。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

可用的模式取决于您具体的 Viessmann 设备。请务必查看气候实体的 `vicare_modes` 属性，以了解它接受的值。

有关标准 Home Assistant 气候模式与 Viessmann 运行模式的映射，请参阅集成页面上的[供暖](/home-assistant/integrations/vicare/#heating)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：夜间切换到低功耗供暖

此自动化每晚将您的 Viessmann 设备设置为低功耗供暖模式，然后您可以在早上将其与第二个自动化配对，以恢复到正常模式。

- 触发器：时间为晚上 11:00
- 动作：设置 ViCare 模式
  - 目标：客厅气候实体
  - ViCare 模式：`heating`

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Reduced heating at night"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: vicare.set_vicare_mode
      target:
        entity_id: climate.living_room
      data:
        vicare_mode: heating
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
