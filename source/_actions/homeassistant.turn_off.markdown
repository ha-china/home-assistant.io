---
title: "通用关闭"
action: homeassistant.turn_off
domain: homeassistant
description: "在单个动作中关闭任意域下的一个或多个实体。"
related_actions:
  - homeassistant.turn_on
  - homeassistant.toggle
---

使用此动作可以关闭一个或多个实体，无论它们属于哪个域（domain）。它的作用类似于 `light.turn_off` 或 `switch.turn_off`，但不局限于单一域。这意味着你可以在同一个动作中同时关闭一盏灯和一个开关。一个常见的用法是创建一个“全部关闭”的动作，在你离家或睡觉时调用。

Home Assistant 会将请求转发给每个实体所属域的对应关闭动作。如果某个实体的域不支持关闭操作，则该实体将被跳过。

{% include actions/ui_header.md %}

要在自动化或脚本中关闭实体：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Home Assistant Core Integration: Generic turn off**。
6. 在 **Targets** 下（参见[目标](#targets)），选择你想要关闭的实体、设备或区域。
7. 选择 **Save**。

### 用户界面中的选项

此动作除了目标之外没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `homeassistant.turn_off`。一个基本示例如下：

{% example %}
action: |
  action: homeassistant.turn_off
  target:
    entity_id:
      - light.living_room
      - switch.tv
{% endexample %}

### YAML 中的选项

此动作除了目标之外没有其他选项。

<a id="targets"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。与大多数动作不同，通用关闭动作不限于单一域。你可以将它指向任何可关闭实体的任意组合，例如灯、开关和风扇。

- **实体（entity）**：某个特定实体，例如 `light.living_room`。
- **设备（device）**：属于某个设备的所有实体。
- **区域（area）**：某个房间或区域中的所有实体。
- **楼层（floor）**：某个楼层上的所有实体。
- **标签（label）**：共享某个标签的所有实体。

你可以在一个动作中组合多种目标类型。例如，你可以同时添加一盏灯和一整个区域。

## 注意事项

- 域不支持关闭操作的实体会被跳过。其余实体仍会被关闭。

{% include actions/stuck.md %}

{% include actions/related.md %}
