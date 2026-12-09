---
title: "关闭消息"
action: system_bridge.dismiss_message
domain: system_bridge
description: "关闭发送到 System Bridge 计算机的通知。"
related_actions:
  - system_bridge.send_message
---

**System Bridge：关闭消息** 动作会关闭运行 Linux 的计算机上打开的通知。请配合 [发送消息](/home-assistant/actions/system_bridge.send_message/) 返回的 `id` 使用。

{% include actions/ui_header.md %}

要从自动化或脚本关闭通知：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建** 以开始新的自动化或脚本。
3. 如果正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择要控制的对象。在 **按目标** 下（见 [目标](#targets)），选择发送该通知的 System Bridge 通知实体。
6. 从该目标显示的动作中，选择 **关闭消息**。
7. 输入通知 ID。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
ID:
  description: "**发送消息** 动作返回的 ID。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `system_bridge.dismiss_message`。使用 `system_bridge.send_message` 的响应来标识要关闭的通知：

{% example %}
action: |
  action: system_bridge.dismiss_message
  target:
    entity_id: notify.my_computer
  data:
    id: "{{ notification['notify.my_computer'].id }}"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
id:
  description: "`system_bridge.send_message` 动作返回的 ID。"
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="notify" %}

## 须知

- 此动作仅适用于 Linux。
- 该动作在 Windows 和 macOS 上会失败，或者在通知已不再打开时也会失败。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
