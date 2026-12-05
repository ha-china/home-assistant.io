---
title: "吸尘器区域清扫"
action: xiaomi_miio.vacuum_clean_zone
domain: xiaomi_miio
description: "启动小米扫地机器人清扫一个或多个矩形区域。"
related_actions:
  - xiaomi_miio.vacuum_clean_segment
  - xiaomi_miio.vacuum_goto
---

**Xiaomi Home: 吸尘器区域清扫**动作会启动小米扫地机器人清扫一个或多个矩形区域。您可以通过一组坐标定义每个区域，并选择吸尘器清扫每个区域的次数。

{% include actions/ui_header.md %}

要在自动化或脚本中清扫某个区域：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的设备。在 **By target** 下（参见[目标](#targets)），选择您要控制的小米扫地机器人。
6. 在该目标显示的动作中，在 **Xiaomi Home** 下，选择 **Vacuum clean zone**。
7. 输入 **Zone** 坐标和 **Repeats** 次数。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Zone:
  description: 区域列表。每个区域是一个包含四个整数的列表，用于描述矩形的起始和结束坐标。
  required: true
Repeats:
  description: 清扫每个区域的次数，介于 1 到 3 之间。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `xiaomi_miio.vacuum_clean_zone`。一个基本示例如下：

{% example %}
action: |
  action: xiaomi_miio.vacuum_clean_zone
  target:
    entity_id: vacuum.xiaomi_vacuum
  data:
    repeats: 1
    zone:
      - [30914, 26007, 35514, 28807]
      - [20232, 22496, 26032, 26496]
{% endexample %}

这会在 `vacuum.xiaomi_vacuum` 上各清扫两个区域一次。

### YAML 中的选项

{% options_yaml %}
zone:
  description: 区域列表。每个区域是一个包含四个整数的列表，用于描述矩形的起始和结束坐标。
  required: true
  type: list
repeats:
  description: 清扫每个区域的次数，介于 1 到 3 之间。
  required: true
  type: integer
{% endoptions_yaml %}

## 了解更多

每个区域是一个格式为 `[x1, y1, x2, y2]` 的包含四个整数的列表。第一对坐标是矩形的一个角，第二对坐标是对角。例如，`[23510, 25311, 25110, 26361]` 会从 `23510, 25311` 坐标开始，沿对角线扩展到 `25110, 26361` 坐标。

{% include actions/targets.md domain="vacuum" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
