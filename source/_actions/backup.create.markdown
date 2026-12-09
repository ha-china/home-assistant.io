---
title: "创建备份"
action: backup.create
domain: backup
description: "为您的 Home Assistant 实例创建一个基本的本地备份。"
related_actions:
  - backup.create_automatic
---

使用此操作可以为您的 Home Assistant 实例快速创建一个本地备份。它始终包含您的 Home Assistant 配置和数据库，并将备份保存到本地存储。

此操作适用于简单的、无需设置的备份。如果您想控制备份的内容、存储位置，或者是否使用密码保护，请配置[自动备份](/home-assistant/common-tasks/general/backups/#setting-up-an-automatic-backup-process)，并改用[创建自动备份](/home-assistant/actions/backup.create_automatic/)操作。

此操作仅在[核心（core）和容器（container）安装方式](/home-assistant/installation/#about-installation-types)上可用。在 Home Assistant Operating System 和 supervised 安装方式上，请使用[创建自动备份](/home-assistant/actions/backup.create_automatic/)。

{% include actions/ui_header.md %}

要通过自动化或脚本创建备份：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Backup: Create backup**。
6. 选择 **Save**。

### 界面中的选项

此操作没有任何选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `backup.create`。它不接受任何选项：

{% example %}
action: |
  action: backup.create
{% endexample %}

### YAML 中的选项

此操作没有任何选项。

## 了解更多

- 备份始终包含您的 Home Assistant 配置和数据库。它不包含加载项（add-on）或额外文件夹，也不会使用密码保护。
- 备份仅保存到本地存储，不会上传到任何地方。
- 只有管理员才能运行此操作。
- 备份在后台运行。此操作会立即返回，而不会等待备份完成。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：按需创建本地备份

在您的仪表盘中添加一个按钮，每当您选择它时就创建一个本地备份，例如在您尝试更改配置之前。

- **触发器**：状态改变
  - **实体**：Create backup 辅助元素
- **动作**：Backup: Create backup

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Back up now"
  triggers:
    - trigger: state
      entity_id: input_button.create_backup
  actions:
    - action: backup.create
{% endexample %}

{% enddetails %}

### 自动化：每晚创建本地备份

通过每晚在同一时间创建备份，保留一份较新的本地副本。

- **触发器**：时间：03:00
- **动作**：Backup: Create backup

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Nightly local backup"
  triggers:
    - trigger: time
      at: "03:00:00"
  actions:
    - action: backup.create
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
