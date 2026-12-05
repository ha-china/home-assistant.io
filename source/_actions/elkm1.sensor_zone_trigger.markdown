---
title: "传感器区域触发"
action: elkm1.sensor_zone_trigger
domain: elkm1
description: "虚拟触发一个 Elk-M1 区域。"
related_actions:
  - elkm1.sensor_zone_bypass
---

**Elk-M1 Control: Sensor zone trigger** 动作会虚拟触发一个 Elk-M1 区域。它会在该区域上创建一个瞬时的开放状态，就像末端硬接线回路被物理断开一样。

当你希望自动化模拟区域激活时，这很有用，例如用于测试，或用于驱动对区域开放作出反应的控制器逻辑。

{% include actions/targets.md domain="sensor" %}

{% include actions/ui_header.md %}

要从自动化或脚本触发区域：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新自动化，请在 **When** 部分添加触发器。脚本不需要触发器。它们会在其他对象调用它们时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中，搜索并选择 **Elk-M1 Control: Sensor zone trigger**。
6. 选择要触发的 Elk-M1 区域。
7. 选择 **Save**。

此动作除目标外没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `elkm1.sensor_zone_trigger`。一个基本示例如下所示：

{% example %}
action: |
  action: elkm1.sensor_zone_trigger
  target:
    entity_id: sensor.elkm1_zone_1
{% endexample %}

这会在所选区域上创建一个虚拟的瞬时开放状态。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
