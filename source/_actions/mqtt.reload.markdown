---
title: "重新加载"
action: mqtt.reload
domain: mqtt
description: "从您的 YAML 配置中重新加载 MQTT 实体。"
related_actions:
  - mqtt.publish
  - mqtt.dump
---

使用此操作可重新加载您在 YAML 中手动配置的 MQTT 实体，而无需重启 Home Assistant。一个常见用法是：在 {% term "`configuration.yaml`" %} 文件中编辑完 MQTT 实体后，立即应用您的更改。

此操作仅重新加载您通过 YAML 设置的实体。通过 MQTT 发现自动添加的实体不受影响。

{% include actions/ui_header.md %}

要从自动化或脚本中重新加载 MQTT 实体：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您要设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **MQTT: 重新加载**。
6. 选择 **保存**。

### 界面中的选项

此操作没有选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此操作称为 `mqtt.reload`。它不接受任何选项：

{% example %}
action: |
  action: mqtt.reload
{% endexample %}

### YAML 中的选项

此操作没有选项。

## 须知

- 您通常会在编辑完 MQTT 实体后直接从 {% my tools_actions title="**设置** > **工具** > **操作**" %} 运行此操作，这样无需重启即可看到结果。
- 重新加载完成后，Home Assistant 会触发 `event_mqtt_reloaded` 事件。您可以将此事件用作自动化触发器。
- 只有管理员可以运行此操作。

{% include actions/stuck.md %}

{% include actions/related.md %}
