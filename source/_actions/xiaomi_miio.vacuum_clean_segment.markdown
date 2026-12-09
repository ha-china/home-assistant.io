---
title: "扫地机清扫分区"
action: xiaomi_miio.vacuum_clean_segment
domain: xiaomi_miio
description: "让小米扫地机器人清扫一个或多个分区或房间。"
related_actions:
  - xiaomi_miio.vacuum_clean_zone
  - xiaomi_miio.vacuum_goto
---

**Xiaomi Home: Vacuum clean segment（扫地机清扫分区）** 动作会让小米扫地机器人开始清扫一个或多个分区。分区是扫地机已建图并识别的房间，用数字标识。要了解哪些数字对应哪些房间，请参阅[获取房间编号](/home-assistant/integrations/xiaomi_miio/#retrieving-room-numbers)。

{% include actions/ui_header.md %}

要在自动化或脚本中清扫某个分区：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要控制的小米扫地机器人。
6. 在该目标显示的动作中，在 **Xiaomi Home** 下，选择 **Vacuum clean segment**。
7. 输入要清扫的 **分区**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Segments:
  description: 要清扫的单个分区编号或分区编号列表。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `xiaomi_miio.vacuum_clean_segment`。一个基本示例如下：

{% example %}
action: |
  action: xiaomi_miio.vacuum_clean_segment
  target:
    entity_id: vacuum.xiaomi_vacuum
  data:
    segments: [1, 2]
{% endexample %}

这将清扫 `vacuum.xiaomi_vacuum` 上的分区 1 和 2。要清扫单个分区，请传入单个数字，例如 `segments: 1`。

### YAML 中的选项

{% options_yaml %}
segments:
  description: 要清扫的单个分区编号或分区编号列表。
  required: true
  type: [integer, list]
{% endoptions_yaml %}

## 温馨提示

- 要多次清扫某个房间，请在列表中重复其编号。例如，`segments: [1, 1]` 会将分区 1 清扫两次。

{% include actions/targets.md domain="vacuum" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
