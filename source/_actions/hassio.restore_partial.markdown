---
title: "从部分备份恢复"
action: hassio.restore_partial
domain: hassio
description: "从部分备份中恢复。"
related_actions:
  - hassio.restore_full
  - hassio.backup_partial
---

使用此动作恢复备份中的选定部分：Home Assistant 设置、特定应用（apps）和特定文件夹。当你只想回滚其中一项（例如单个应用）而不影响系统其余部分时，这非常方便。

{% caution %}
恢复操作会用备份中的内容覆盖你选择的部分。在备份创建之后你对这些部分所做的任何更改都将丢失。大多数人是在 UI 的备份页面中执行恢复，而不是通过自动化。
{% endcaution %}

{% include actions/ui_header.md %}

要在自动化或脚本中从部分备份恢复：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果你在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Home Assistant Supervisor: 从部分备份恢复**。
6. 输入备份的 **Slug**，选择要恢复的内容，并可选地输入其 **密码**。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Slug:
  description: 要恢复的备份的 slug。
  required: true
Home Assistant settings:
  description: 恢复 Home Assistant 设置。
  required: false
Apps:
  description: 要从备份中恢复的应用。
  required: false
Folders:
  description: 要从备份中恢复的文件夹。
  required: false
Password:
  description: 备份的密码（如果备份受密码保护）。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `hassio.restore_partial`。一个基本示例如下：

{% example %}
action: |
  action: hassio.restore_partial
  data:
    slug: 1f2e3d4c
    homeassistant: true
{% endexample %}

你可以在 **设置** > **系统** > **备份** 下找到备份的 slug。

### YAML 中的选项

{% options_yaml %}
slug:
  description: 要恢复的备份的 slug。
  required: true
  type: string
homeassistant:
  description: 恢复 Home Assistant 设置。
  required: false
  type: boolean
  default: false
apps:
  description: 要从备份中恢复的应用 slug 列表。
  required: false
  type: list
folders:
  description: 要从备份中恢复的文件夹列表。
  required: false
  type: list
password:
  description: 备份的密码（如果备份受密码保护）。
  required: false
  type: string
{% endoptions_yaml %}

## 了解更多

- 只有管理员才能运行此动作。
- 此动作仅在你运行 {% term "Home Assistant Operating System" %} 或 Supervised 安装方式时可用。在 {% term "Home Assistant Container" %} 或 {% term "Home Assistant Core" %} 上不可用。
- 如果你恢复 Home Assistant 设置，Home Assistant 会在恢复过程中重启，因此会有一段时间不可用。

{% include actions/stuck.md %}

{% include actions/related.md %}
