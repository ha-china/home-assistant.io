---
title: "遥控学习命令"
action: xiaomi_miio.remote_learn_command
domain: xiaomi_miio
description: "使用小米红外遥控器学习红外命令。"
related_actions:
  - xiaomi_miio.remote_set_led_on
  - xiaomi_miio.remote_set_led_off
---

**Xiaomi Home: 遥控学习命令**动作会让小米红外遥控器进入学习模式。启动后，将实体遥控器对准设备并按下一个按钮。学习到的命令会以通知的形式显示在“概览”中，可直接复制到你的配置中。

{% include actions/ui_header.md %}

要从自动化或脚本中学习命令：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **那么执行** 部分，选择 **添加动作**。
5. 选择你要控制的设备。在 **按目标** 下（参见[目标](#targets)），选择你要控制的小米红外遥控器。
6. 在该目标显示的动作中，在 **Xiaomi Home** 下，选择 **遥控学习命令**。
7. 可选：设置 **槽位** 和 **超时时间**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Slot:
  description: 用于保存学习到的红外命令的存储槽位。
Timeout:
  description: 等待学习命令的时长（以秒为单位），超时后放弃。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `xiaomi_miio.remote_learn_command`。基本示例如下：

{% example %}
action: |
  action: xiaomi_miio.remote_learn_command
  target:
    entity_id: remote.xiaomi_miio_remote
  data:
    slot: 1
    timeout: 30
{% endexample %}

这会在 `remote.xiaomi_miio_remote` 上开始学习命令，将其保存到槽位 1，并最多等待 30 秒。

### YAML 中的选项

{% options_yaml %}
slot:
  description: 用于保存学习到的红外命令的存储槽位。
  required: false
  type: integer
  default: 1
timeout:
  description: 等待学习命令的时长（以秒为单位），超时后放弃。
  required: false
  type: integer
  default: 10
{% endoptions_yaml %}

{% include actions/targets.md domain="remote" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
