---
title: "通用切换"
action: homeassistant.toggle
domain: homeassistant
description: "在单个动作中切换任意域下的一个或多个实体的开或关。"
related_actions:
  - homeassistant.turn_on
  - homeassistant.turn_off
---

使用此动作可以切换一个或多个实体的开或关，无论它们属于哪个域（domain）。它的作用类似于 `light.toggle` 或 `switch.toggle`，但不局限于单一域。这意味着您可以在同一个动作中同时切换一个灯和一个开关。一个常见的用法是用单个按钮将一组设备切换到与其当前状态相反的状态。

Home Assistant 会将请求转发给每个实体所属域的对应切换动作。如果某个实体的域不支持切换，则该实体将被跳过。

{% include actions/ui_header.md %}

要在自动化或脚本中切换实体：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Home Assistant Core Integration: Generic toggle**。
6. 在 **Targets** 下（参见[目标](#targets)），选择您想要切换的实体、设备或区域。
7. 选择 **Save**。

### UI 中的选项

此动作除了目标之外没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `homeassistant.toggle`。一个基本示例如下：

{% example %}
action: |
  action: homeassistant.toggle
  target:
    entity_id:
      - light.living_room
      - switch.tv
{% endexample %}

### YAML 中的选项

此动作除了目标之外没有其他选项。

<a id="targets"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。与大多数动作不同，通用切换动作不限于单一域。您可以将它指向任何可切换的实体组合，例如灯、开关和风扇。

- **实体（entity）**：某个特定实体，例如 `light.living_room`。
- **设备（device）**：属于某个设备的所有实体。
- **区域（area）**：某个房间或区域中的所有实体。
- **楼层（floor）**：某个楼层上的所有实体。
- **标签（label）**：共享某个标签的所有实体。

您可以在一个动作中组合多种目标类型。例如，您可以同时添加单个灯和整个区域。

## 注意事项

- 每个实体都会切换到与其当前状态相反的状态。处于开启状态的实体会被关闭，处于关闭状态的实体会被开启。
- 其域不支持切换的实体会被跳过。

{% include actions/stuck.md %}

{% include actions/related.md %}
