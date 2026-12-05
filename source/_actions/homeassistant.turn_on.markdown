---
title: "通用开启"
action: homeassistant.turn_on
domain: homeassistant
description: "在单个动作中开启任意域中的一个或多个实体。"
related_actions:
  - homeassistant.turn_off
  - homeassistant.toggle
---

使用此动作可开启一个或多个实体，无论它们属于哪个域。它的工作方式类似于 `light.turn_on` 或 `switch.turn_on`，但它并不限于单个域。这意味着你可以在同一个动作中开启一盏灯和一个开关。一个常见用法是在脚本中使用单个“全部开启”动作，同时包含灯、开关和其他设备。

Home Assistant 会将请求转交给与每个实体所属域相匹配的开启动作。如果某个实体所属的域不支持开启操作，则会跳过该实体。

{% include actions/ui_header.md %}

要从自动化或脚本中开启实体：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Home Assistant Core Integration: Generic turn on**。
6. 在 **Targets**（参见 [Targets](#targets)）下，选择要开启的实体、设备或区域。
7. 选择 **Save**。

### UI 中的选项

此动作除了其目标之外没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `homeassistant.turn_on`。一个基本示例如下：

{% example %}
action: |
  action: homeassistant.turn_on
  target:
    entity_id:
      - light.living_room
      - switch.tv
{% endexample %}

### YAML 中的选项

此动作除了其目标之外没有其他选项。

<a id="targets"></a>

## 动作的目标

此动作需要一个目标。目标是动作的对象。与大多数动作不同，通用开启动作不限于一个域。你可以将其指向任何可以开启的实体组合，例如灯、开关和风扇。

- **Entity**：一个特定实体，例如 `light.living_room`。
- **Device**：属于某个设备的每个实体。
- **Area**：房间或区域中的每个实体。
- **Floor**：楼层上的每个实体。
- **Label**：共享某个标签的每个实体。

你可以在一个动作中组合多种目标类型。例如，你可以同时添加一盏灯和一整个区域。

## 须知

- 所属域不支持开启的实体会被跳过。其余实体仍会被开启。

{% include actions/stuck.md %}

{% include actions/related.md %}
