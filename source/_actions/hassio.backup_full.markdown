---
title: "创建完整备份"
action: hassio.backup_full
domain: hassio
response: optional
description: "创建完整备份。"
related_actions:
  - hassio.backup_partial
  - hassio.restore_full
---

使用此操作可以创建系统的完整备份。完整备份包含 Home Assistant、所有应用及其数据，因此以后出现问题时可恢复全部内容。常见用途是每晚自动备份，或在安装更新前进行备份。

{% include actions/ui_header.md %}

从自动化或脚本创建完整备份：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在其它对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加操作**。
5. 搜索并选择 **Home Assistant Supervisor: Create a full backup**。
6. 可选：填写下面描述的选项。
7. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Name:
  description: 备份的名称。如果留空，则使用当前日期和时间。
  required: false
Password:
  description: 用于保护备份的密码。
  required: false
Compressed:
  description: 压缩备份文件。默认启用压缩。
  required: false
Location:
  description: 用于存放备份的网络存储的名称。如果留空，备份将存储在本地。
  required: false
Home Assistant exclude database:
  description: 从备份中排除 Home Assistant 数据库文件。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，请将此操作称为 `hassio.backup_full`。基本示例如下：

{% example %}
action: |
  action: hassio.backup_full
  data:
    name: "Manual full backup"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
name:
  description: 备份的名称。如果省略此项，则使用当前日期和时间。
  required: false
  type: string
password:
  description: 用于保护备份的密码。
  required: false
  type: string
compressed:
  description: 压缩备份文件。
  required: false
  type: boolean
  default: true
location:
  description: 用于存放备份的网络存储的名称。如果省略此项，备份将存储在本地。
  required: false
  type: string
homeassistant_exclude_database:
  description: 从备份中排除 Home Assistant 数据库文件。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应中包含所创建备份的 slug。例如，你可以使用该 slug 来复制或引用该备份。

{% example %}
action: |
  action: hassio.backup_full
  data:
    name: "Manual full backup"
  response_variable: backup
{% endexample %}

随后 `backup` 变量中会保存该 slug：

```yaml
backup: 1f2e3d4c
```

{% include actions/more_examples.md %}

### 自动化：每晚创建完整备份

每晚自动创建完整备份，这样你始终有一个较新的备份可用作回退。

- **触发器**：时间，03:00
- **操作**：Home Assistant Supervisor: Create a full backup
  - **名称**：`Nightly backup`

{% details "显示示例 YAML" %}

{% example %}
automation: |
  alias: "Nightly full backup"
  triggers:
    - trigger: time
      at: "03:00:00"
  actions:
    - action: hassio.backup_full
      data:
        name: "Nightly backup"
{% endexample %}

{% enddetails %}

### 自动化：核心更新前创建完整备份

当 Home Assistant Core 有可用更新时创建完整备份，以便在更新引发问题时回滚。

- **触发器**：状态变化
  - **实体**：Home Assistant core update
  - **变为**：Update available
- **操作**：Home Assistant Supervisor: Create a full backup
  - **名称**：`Before core update`

{% details "显示示例 YAML" %}

{% example %}
automation: |
  alias: "Backup before a core update"
  triggers:
    - trigger: state
      entity_id: update.home_assistant_core_update
      to: "on"
  actions:
    - action: hassio.backup_full
      data:
        name: "Before core update"
{% endexample %}

{% enddetails %}

## 须知

- 只有管理员才能运行此操作。
- 此操作仅在运行 {% term "Home Assistant Operating System" %} 或 Supervised 安装方式时可用。在 {% term "Home Assistant Container" %} 或 {% term "Home Assistant Core" %} 上不可用。
- 备份在后台运行。根据系统的规模，可能要过一段时间才能完成。

{% include actions/stuck.md %}

{% include actions/related.md %}
