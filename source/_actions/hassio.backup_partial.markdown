---
title: "创建部分备份"
action: hassio.backup_partial
domain: hassio
response: optional
description: "创建部分备份。"
related_actions:
  - hassio.backup_full
  - hassio.restore_partial
---

使用此动作创建部分备份，你可以精确选择要包含的内容：Home Assistant 设置、特定应用和特定文件夹。常见的用法是：频繁地做一个小规模的、仅包含 Home Assistant 设置的备份，同时另外执行频率较低的全量备份。

{% include actions/ui_header.md %}

要从自动化或脚本创建部分备份：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Home Assistant Supervisor: Create a partial backup**。
6. 选择要包含的内容，并可选地填写下文描述的其他选项。
7. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Home Assistant settings:
  description: 在备份中包含 Home Assistant 设置。
  required: false
Apps:
  description: 要包含在备份中的应用。
  required: false
Folders:
  description: 要包含在备份中的文件夹。
  required: false
Name:
  description: 备份的名称。如果留空，则使用当前日期和时间。
  required: false
Password:
  description: 用于保护备份的密码。
  required: false
Compressed:
  description: 压缩备份文件。默认开启压缩。
  required: false
Location:
  description: 用于存放备份的网络存储名称。如果留空，备份将存储在本地。
  required: false
Home Assistant exclude database:
  description: 从备份中排除 Home Assistant 数据库文件。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `hassio.backup_partial`。一个基本示例如下：

{% example %}
action: |
  action: hassio.backup_partial
  data:
    name: "Settings backup"
    homeassistant: true
{% endexample %}

对于 `apps`，请使用每个应用的 slug（标识符），你可以在应用的页面上、**设置** > **加载项** 下找到它。

### YAML 中的选项

{% options_yaml %}
homeassistant:
  description: 在备份中包含 Home Assistant 设置。
  required: false
  type: boolean
  default: false
apps:
  description: 要包含在备份中的应用 slug 列表。
  required: false
  type: list
folders:
  description: 要包含在备份中的文件夹列表。
  required: false
  type: list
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
  description: 用于存放备份的网络存储名称。如果省略此项，备份将存储在本地。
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

响应中包含所创建备份的 slug。

{% example %}
action: |
  action: hassio.backup_partial
  data:
    name: "Settings backup"
    homeassistant: true
  response_variable: backup
{% endexample %}

随后 `backup` 变量中保存该 slug：

```yaml
backup: 1f2e3d4c
```

{% include actions/more_examples.md %}

### 自动化：每天备份你的设置

创建一个小规模、高频的备份，仅包含你的 Home Assistant 设置，这样小失误也能轻松撤销。

- **触发器**：时间，02:00
- **动作**：Home Assistant Supervisor: Create a partial backup
  - **名称**：`Daily settings backup`
  - **Home Assistant settings**：开启

{% details "显示示例 YAML" %}

{% example %}
automation: |
  alias: "Daily settings backup"
  triggers:
    - trigger: time
      at: "02:00:00"
  actions:
    - action: hassio.backup_partial
      data:
        name: "Daily settings backup"
        homeassistant: true
{% endexample %}

{% enddetails %}

### 自动化：备份特定应用

在备份设置的同时备份几个特定应用，例如在更新它们之前。

- **触发器**：时间
  - **在时间**：`02:30`
- **动作**：Home Assistant Supervisor: Create a partial backup
  - **名称**：`App backup`
  - **Home Assistant settings**：开启
  - **Apps**：`["core_mosquitto", "a0d7b954_nodered"]`

{% details "显示示例 YAML" %}

{% example %}
automation: |
  alias: "Backup selected apps"
  triggers:
    - trigger: time
      at: "02:30:00"
  actions:
    - action: hassio.backup_partial
      data:
        name: "App backup"
        homeassistant: true
        apps:
          - core_mosquitto
          - a0d7b954_nodered
{% endexample %}

{% enddetails %}

## 须知

- 只有管理员可以运行此动作。
- 只有在运行 {% term "Home Assistant Operating System" %} 或 Supervised 安装方式时，此动作才可用。它在 {% term "Home Assistant Container" %} 或 {% term "Home Assistant Core" %} 上不可用。
- 要包含 Home Assistant 设置，请将 **Home Assistant settings** 设为开启。较旧的配置在 `folders` 下列出 `"homeassistant"` 仍然可用，但 `homeassistant` 选项是当前实现此功能的方式。

{% include actions/stuck.md %}

{% include actions/related.md %}
