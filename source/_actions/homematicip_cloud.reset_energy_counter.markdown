---
title: "重置能耗计数器"
action: homematicip_cloud.reset_energy_counter
domain: homematicip_cloud
description: "重置测量实体的能耗计数器。"
related_actions:
  - homematicip_cloud.set_active_climate_profile
  - homematicip_cloud.set_home_cooling_mode
---

**HomematicIP Cloud: Reset energy counter** 动作会将 Homematic IP 测量实体的能耗计数器重置为零。

此动作仅对 Home Assistant 管理员可用。

{% include actions/ui_header.md %}

要从自动化或脚本中重置能耗计数器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **HomematicIP Cloud: Reset energy counter**。
6. 输入要重置的 **实体**。
7. 选择 **保存**。

此动作不支持目标。相反，你通过 **实体** 字段来指定测量实体。

### 界面中的选项

{% options_ui %}
Entity:
  description: "要重置的测量实体。使用 `all` 关键字可重置所有能耗计数器。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `homematicip_cloud.reset_energy_counter`。一个基本示例如下所示：

{% example %}
action: |
  action: homematicip_cloud.reset_energy_counter
  data:
    entity_id: switch.livingroom
{% endexample %}

这将重置客厅测量实体的能耗计数器。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: >
    要重置的测量实体。使用 `all` 关键字可重置所有能耗计数器。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
