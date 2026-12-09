---
title: "恢复"
action: snapcast.restore
domain: snapcast
description: "恢复之前为一个或多个 Snapcast 扬声器拍摄的快照。"
related_actions:
  - snapcast.snapshot
  - snapcast.set_latency
---

**Snapcast: Restore** 动作会将一个或多个 Snapcast 扬声器恢复到您之前通过[快照（Snapshot）](/home-assistant/actions/snapcast.snapshot/)保存的播放状态。

当您想为门铃或通知音中断播放，然后从上次中断的地方继续时，这一对动作非常实用。

{% include actions/ui_header.md %}

要从自动化或脚本中恢复快照：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要恢复的 Snapcast 扬声器。
6. 在该目标显示的动作中，在 **Snapcast** 下，选择 **Restore**。
7. 选择 **Save**。

### 界面中的选项

此动作在界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `snapcast.restore`。一个基本示例如下：

{% example %}
action: |
  action: snapcast.restore
  target:
    entity_id: media_player.snapcast_living_room
{% endexample %}

这会将所选扬声器恢复到其保存的播放状态。

### YAML 中的选项

此动作在 YAML 中没有其他选项。

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

## 谨记

- 必须已为同一扬声器拍摄过[快照（Snapshot）](/home-assistant/actions/snapcast.snapshot/)。完整的门铃示例请参见快照页面。

{% include actions/related.md %}
