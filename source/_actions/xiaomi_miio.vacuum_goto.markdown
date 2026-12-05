---
title: "扫地机器人前往指定位置"
action: xiaomi_miio.vacuum_goto
domain: xiaomi_miio
description: "将小米扫地机器人发送到其地图上的指定坐标。"
related_actions:
  - xiaomi_miio.vacuum_clean_zone
  - xiaomi_miio.vacuum_clean_segment
---

**Xiaomi Home：扫地机器人前往指定位置** 动作会将小米扫地机器人发送到其地图上的指定点，该点由 x 和 y 坐标定义。

{% include actions/ui_header.md %}

要从自动化或脚本中将扫地机器人发送到某个坐标：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的设备。在 **按目标** 下（参见[目标](#targets)），选择您要控制的小米扫地机器人。
6. 在该目标显示的动作中，在 **Xiaomi Home** 下，选择 **扫地机器人前往指定位置**。
7. 输入 **X 坐标** 和 **Y 坐标**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
X coordinate:
  description: 将扫地机器人发送到的 x 坐标。充电座位于 x 坐标 25500 处。
  required: true
Y coordinate:
  description: 将扫地机器人发送到的 y 坐标。充电座位于 y 坐标 25500 处。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `xiaomi_miio.vacuum_goto`。一个基本示例如下：

{% example %}
action: |
  action: xiaomi_miio.vacuum_goto
  target:
    entity_id: vacuum.xiaomi_vacuum
  data:
    x_coord: 27500
    y_coord: 32000
{% endexample %}

这会将 `vacuum.xiaomi_vacuum` 发送到 `27500, 32000` 坐标。

### YAML 中的选项

{% options_yaml %}
x_coord:
  description: 将扫地机器人发送到的 x 坐标。充电座位于 x 坐标 25500 处。
  required: true
  type: integer
y_coord:
  description: 将扫地机器人发送到的 y 坐标。充电座位于 y 坐标 25500 处。
  required: true
  type: integer
{% endoptions_yaml %}

## 温馨提示

- 如果扫地机器人正在移动且未响应该动作，请先调用 `vacuum.pause` 或 `vacuum.stop` 动作，然后重试。

{% include actions/targets.md domain="vacuum" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
