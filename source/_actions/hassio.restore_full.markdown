---
title: "从完整备份恢复"
action: hassio.restore_full
domain: hassio
description: "从完整备份中恢复。"
related_actions:
  - hassio.restore_partial
  - hassio.backup_full
---

使用此动作从完整备份恢复您的系统。这会将您当前的 Home Assistant、应用及其数据替换为备份中的内容。

{% caution %}
恢复操作会用备份的内容覆盖您当前的设置。备份创建之后所做的任何更改都将丢失。大多数人是在 UI 的备份页面进行恢复，而不是通过自动化。
{% endcaution %}

{% include actions/ui_header.md %}

要通过自动化或脚本从完整备份恢复：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Home Assistant Supervisor: Restore from full backup**。
6. 输入要恢复的备份的 **Slug**，以及可选的 **Password**。
7. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Slug:
  description: 要恢复的备份的 slug。
  required: true
Password:
  description: 备份的密码（如果备份受密码保护）。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `hassio.restore_full`。一个基本示例如下：

{% example %}
action: |
  action: hassio.restore_full
  data:
    slug: 1f2e3d4c
{% endexample %}

您可以在 **Settings** > **System** > **Backups** 下找到备份的 slug。

### YAML 中的选项

{% options_yaml %}
slug:
  description: 要恢复的备份的 slug。
  required: true
  type: string
password:
  description: 备份的密码（如果备份受密码保护）。
  required: false
  type: string
{% endoptions_yaml %}

## 了解更多

- 只有管理员才能运行此动作。
- 此动作仅在您运行 {% term "Home Assistant Operating System" %} 或 Supervised 安装方式时可用。在 {% term "Home Assistant Container" %} 或 {% term "Home Assistant Core" %} 上不可用。
- Home Assistant 会作为恢复过程的一部分重启，因此会有一段时间不可用。

{% include actions/stuck.md %}

{% include actions/related.md %}
