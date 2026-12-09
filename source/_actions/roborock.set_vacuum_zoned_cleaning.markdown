---
title: "区域清扫"
action: roborock.set_vacuum_zoned_cleaning
domain: roborock
description: "使用 Roborock 扫地机器人清扫一个矩形区域。"
related_actions:
  - roborock.get_vacuum_current_position
  - roborock.set_vacuum_goto_position
  - roborock.get_maps
---

使用此动作清扫一个矩形区域，而不是整个楼层。您通过两个相对的角来定义区域，每个角以扫地机器人地图上的 X 和 Y 坐标给出。

可以用它来在晚餐后清扫餐桌下方的区域，或者在有人穿着沾满泥的鞋子进来后清扫走廊。

{% include actions/ui_header.md %}

要从自动化或脚本中清扫一个区域：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要用来清扫的 Roborock 扫地机器人。
6. 在该目标显示的动作中，在 **Roborock** 下，选择 **Clean zone**。
7. 输入区域一个角的 **X1-coordinate** 和 **Y1-coordinate**，以及相对角的 **X2-coordinate** 和 **Y2-coordinate**。
8. 将 **Repeats** 设置为您想要的额外清扫次数。`0` 表示清扫该区域一次。
9. 选择 **Save**。

### 界面中的选项

{% options_ui %}
X1-coordinate:
  description: "区域第一个角的 X 坐标。坐标相对于充电座：x=25500, y=25500 是充电座的位置。"
Y1-coordinate:
  description: "区域第一个角的 Y 坐标。坐标相对于充电座：x=25500, y=25500 是充电座的位置。"
X2-coordinate:
  description: "区域相对角的 X 坐标。坐标相对于充电座：x=25500, y=25500 是充电座的位置。"
Y2-coordinate:
  description: "区域相对角的 Y 坐标。坐标相对于充电座：x=25500, y=25500 是充电座的位置。"
Repeats:
  description: "扫地机器人在该区域上额外清扫的次数。`0` 清扫一次，`1` 清扫两次，`2` 清扫三次。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `roborock.set_vacuum_zoned_cleaning`。一个基本示例如下：

{% example %}
action: |
  action: roborock.set_vacuum_zoned_cleaning
  target:
    entity_id: vacuum.roborock_s7
  data:
    x1: 28582
    y1: 21363
    x2: 27425
    y2: 22816
    # Clean the zone once, then go over it a second time.
    repeats: 1
{% endexample %}

### YAML 中的选项

{% options_yaml %}
x1:
  description: "区域第一个角的 X 坐标。坐标相对于充电座：x=25500, y=25500 是充电座的位置。"
  required: true
  type: integer
y1:
  description: "区域第一个角的 Y 坐标。坐标相对于充电座：x=25500, y=25500 是充电座的位置。"
  required: true
  type: integer
x2:
  description: "区域相对角的 X 坐标。坐标相对于充电座：x=25500, y=25500 是充电座的位置。"
  required: true
  type: integer
y2:
  description: "区域相对角的 Y 坐标。坐标相对于充电座：x=25500, y=25500 是充电座的位置。"
  required: true
  type: integer
repeats:
  description: >
    扫地机器人在该区域上额外清扫的次数。`0` 清扫一次，`1` 清扫两次，`2` 清扫三次。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="vacuum" %}

## 了解更多

- 这些坐标使用扫地机器人自己的地图，与[获取当前位置](/home-assistant/actions/roborock.get_vacuum_current_position/)和[前往位置](/home-assistant/actions/roborock.set_vacuum_goto_position/)使用的地图相同。充电座位于大约 x=25500, y=25500 处。
- 要找到某个位置的坐标，可以让扫地机器人开到那里，然后使用[获取当前位置](/home-assistant/actions/roborock.get_vacuum_current_position/)。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
