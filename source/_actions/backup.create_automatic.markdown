---
title: "创建自动备份"
action: backup.create_automatic
domain: backup
description: "使用你已配置的自动备份设置创建备份。"
related_actions:
  - backup.create
---

使用此动作，按照你已为自动备份配置好的设置来创建备份。它会完全按照计划备份的内容进行备份，包括相同的加载项、文件夹、密码、位置和保留策略，但它会在你调用时运行。

当你想在自定的时间额外备份一次、在内置自动备份之外再加一层保障，或在做出重大更改之前先备份，这个动作就很有用。你只需在 {% my backup title="**设置** > **系统** > **备份**" %} 的 **备份设置** 中配置一次备份内容，此动作便会沿用这些设置。

此动作适用于所有安装类型。

{% include actions/ui_header.md %}

要从自动化或脚本创建备份：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **备份：创建自动备份**。
6. 选择 **保存**。

### 界面中的选项

此动作没有选项。它使用你已配置的备份设置。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `backup.create_automatic`。它不接受任何选项：

{% example %}
action: |
  action: backup.create_automatic
{% endexample %}

### YAML 中的选项

此动作没有选项。它使用你已配置的备份设置。

## 须知

- 此动作遵循你在 **备份设置** 中设置的所有内容，因此它会上传到相同的位置、应用相同的密码，并遵循与计划备份相同的保留策略。
- 只有管理员才能运行此动作。
- 备份在后台运行。此动作会立即返回，无需等待备份完成。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：每晚额外备份一次

内置自动备份已按计划运行。如果你希望在其他时间再获得一份安全副本，例如在每晚维护例程之前，你可以自行触发一次备份。

- **触发器**：时间：04:00
- **动作**：备份：创建自动备份

{% details "显示示例 YAML" %}

{% example %}
automation: |
  alias: "Extra nightly backup"
  triggers:
    - trigger: time
      at: "04:00:00"
  actions:
    - action: backup.create_automatic
{% endexample %}

{% enddetails %}

### 自动化：在 Home Assistant 更新前创建新备份

当出现新的 Home Assistant 更新时，立即创建一份新备份。这样在安装更新之前，你始终有一份最近的备份可以回退。

- **触发器**：状态改变
  - **实体**：Home Assistant core update
  - **变为**：开
- **动作**：备份：创建自动备份

{% details "显示示例 YAML" %}

{% example %}
automation: |
  alias: "Back up when an update is available"
  triggers:
    - trigger: state
      entity_id: update.home_assistant_core_update
      to: "on"
  actions:
    - action: backup.create_automatic
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
