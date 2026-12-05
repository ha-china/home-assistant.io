---
title: "设置延迟"
action: snapcast.set_latency
domain: snapcast
description: "设置 Snapcast 扬声器的延迟。"
related_actions:
  - snapcast.snapshot
  - snapcast.restore
---

**Snapcast: Set latency** 动作用于调整 Snapcast 扬声器的音频延迟，单位为毫秒。使用它可以微调时序，使扬声器与多房间音频系统中的其他设备保持同步。

当某个扬声器的声音比其他扬声器稍快或稍慢时，这个功能就很有用，例如通过较慢链路连接的扬声器。

{% include actions/ui_header.md %}

要在自动化或脚本中设置扬声器的延迟：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要调整的 Snapcast 扬声器。
6. 在该目标显示的动作中，在 **Snapcast** 下，选择 **Set latency**。
7. 输入以毫秒为单位的 **Latency**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Latency:
  description: 延迟，单位为毫秒，范围为 1 到 1000。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `snapcast.set_latency`。一个基本示例如下：

{% example %}
action: |
  action: snapcast.set_latency
  target:
    entity_id: media_player.snapcast_kitchen
  data:
    latency: 100
{% endexample %}

这会将厨房扬声器的延迟设置为 100 毫秒。

### YAML 中的选项

{% options_yaml %}
latency:
  description: >
    延迟，单位为毫秒，范围为 1 到 1000。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
