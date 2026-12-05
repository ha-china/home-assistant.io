---
title: "删除通知"
action: ntfy.delete
domain: ntfy
description: "从 ntfy 主题中删除一条通知。"
since: "2026.2"
related_actions:
  - ntfy.publish
  - ntfy.clear
---

**ntfy: Delete notification**（删除通知）动作会从 ntfy 主题中删除一条通知。

要删除一条通知，你必须提供其消息 ID 或序列 ID。序列 ID 可以在发送通知时指定。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **ntfy: Delete notification**。
6. 在 **Targets** 下，选择要删除的通知所在的主题（参见 [Targets](#targets)）。
7. 在 **Sequence ID** 下，输入要删除的通知的序列 ID 或消息 ID。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Sequence ID:
  description: 要删除的通知的序列 ID 或消息 ID。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `ntfy.delete`。一个基本示例如下：

{% example %}
action: |
  action: ntfy.delete
  target:
    entity_id: notify.mytopic
  data:
    sequence_id: "motion-detected"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
sequence_id:
  description: >
    要删除的通知的序列 ID 或消息 ID。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="notify" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在移动检测解除时删除通知

当后院的移动检测解除时，删除之前发送的 motion-detected 通知。

- **Trigger**：移动检测解除
  - **Target**：Backyard 区域
- **Action**：ntfy: Delete notification
  - **Target**：ntfy 主题 `mytopic`

{% details "YAML example for deleting a notification when motion is cleared" %}
{% example %}
automation: |
  triggers:
    - trigger: motion.cleared
      target:
        area_id: backyard
  actions:
    - action: ntfy.delete
      data:
        sequence_id: "motion-detected"
      target:
        entity_id: notify.mytopic
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
