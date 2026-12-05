---
title: "遥控器关闭 LED"
action: xiaomi_miio.remote_set_led_off
domain: xiaomi_miio
description: "关闭小米红外遥控器的蓝色 LED。"
related_actions:
  - xiaomi_miio.remote_set_led_on
  - xiaomi_miio.remote_learn_command
---

**Xiaomi Home: 遥控器关闭 LED** 动作会关闭小米红外遥控器的蓝色状态 LED。

{% include actions/ui_header.md %}

要从自动化或脚本中关闭 LED：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见 [目标](#targets)），选择您想要控制的小米红外遥控器。
6. 在该目标显示的动作中，在 **Xiaomi Home** 下，选择 **遥控器关闭 LED**。
7. 选择 **保存**。

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `xiaomi_miio.remote_set_led_off`。一个基本示例如下：

{% example %}
action: |
  action: xiaomi_miio.remote_set_led_off
  target:
    entity_id: remote.xiaomi_miio_remote
{% endexample %}

这将关闭 `remote.xiaomi_miio_remote` 的蓝色 LED。

{% include actions/targets.md domain="remote" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
