---
title: "更新"
action: icloud.update
domain: icloud
description: "为 Apple 账户上的设备请求位置和状态更新。"
related_actions:
  - icloud.play_sound
  - icloud.display_message
  - icloud.lost_device
---

**Apple iCloud: 更新** 动作会为关联到 Apple 账户的设备请求最新的位置和状态更新。

为了节省电池电量，Home Assistant 会按动态间隔轮询你的设备。当你需要立即获取最新位置时，此动作很有用，例如在门打开时检查是否有人在家。

{% include actions/ui_header.md %}

要从自动化或脚本中请求更新：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们在其他对象调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Apple iCloud: 更新**。
6. 可选：输入要更新的 **账户**。留空则更新每个已配置的 Apple 账户。
7. 选择 **保存**。

此动作不支持目标。在界面中，系统不会提示你选择区域、设备、实体或标签。

### 界面中的选项

{% options_ui %}
Account:
  description: The Apple Account username (email) to update. Leave empty to update every configured account.
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `icloud.update`。一个基本示例如下所示：

{% example %}
action: |
  action: icloud.update
  data:
    account: "steve@apple.com"
{% endexample %}

这会为给定账户上的所有设备请求更新。

### YAML 中的选项

{% options_yaml %}
account:
  description: >
    The Apple Account username (email) to update. Leave empty to update every
    configured account.
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：前门打开时检查是否在家

当前门打开时，请求位置更新，以便存在检测反映最新位置。

- **触发器**：状态改变
  - **实体**：前门传感器
  - **变为**：打开
- **动作**：Apple iCloud: 更新

{% details "门打开时请求更新的 YAML 示例" %}

{% example %}
automation: |
  alias: "Update iCloud location on door open"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  actions:
    - action: icloud.update
      data:
        account: "steve@apple.com"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
