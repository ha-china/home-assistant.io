---
title: "关闭通知"
action: ntfy.clear
domain: ntfy
description: "通过将消息标记为已读来关闭 ntfy 主题中的消息。"
since: "2026.2"
related_actions:
  - ntfy.publish
  - ntfy.delete
---

**ntfy: 关闭通知**动作会将 **ntfy** 主题中先前发送的消息标记为已读，而不会将其删除。当通知不再需要关注，但仍需保留以供日后查看或参考时，此功能非常有用。

要关闭通知，您必须提供其消息 ID 或序列 ID。序列 ID 可以在发送通知时指定。

{% include actions/ui_header.md %}

要从自动化或脚本发送通知：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **ntfy: Dismiss notification**。
6. 在 **Targets** 下，选择您要关闭的通知的主题（参见[目标](#targets)）。
7. 在 **Sequence ID** 下，输入您要关闭的通知的序列 ID 或消息 ID。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Sequence ID:
  description: 要关闭的通知的序列 ID 或消息 ID。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `ntfy.clear`。一个基本示例如下：

{% example %}
action: |
  action: ntfy.clear
  target:
    entity_id: notify.mytopic
  data:
    sequence_id: "motion-detected"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
sequence_id:
  description: >
    要关闭的通知的序列 ID 或消息 ID。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="notify" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：当移动状态清除时关闭通知

当后院的移动状态被清除时，先前发送的移动检测通知会自动关闭。该通知仍保留以供日后查看。

- **触发器**：移动状态清除
  - **目标**：后院区域
- **动作**：ntfy: Dismiss notification
  - **目标**：ntfy 主题 `mytopic`

{% details "YAML example for dismissing a notification when motion is cleared" %}
{% example %}
automation: |
  triggers:
    - trigger: motion.cleared
      target:
        area_id: backyard
  actions:
    - action: ntfy.clear
      data:
        sequence_id: "motion-detected"
      target:
        entity_id: notify.mytopic
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
