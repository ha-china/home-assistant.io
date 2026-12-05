---
title: "向应用的标准输入写入数据"
action: hassio.app_stdin
domain: hassio
description: "向 Home Assistant 应用的标准输入写入数据。"
related_actions:
  - hassio.app_start
  - hassio.app_stop
  - hassio.app_restart
---

使用此操作向{% term app %}的标准输入（stdin）发送数据。这仅适用于设计为从 stdin 读取命令的应用，因此在使用前请先查阅该应用的文档。

{% include actions/ui_header.md %}

要从自动化或脚本向应用的标准输入写入数据：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Home Assistant Supervisor: Write data to app stdin**。
6. 选择要写入的 **App**，并输入要发送的 **Input**。
7. 选择 **Save**。

### UI 中的选项

{% options_ui %}
App:
  description: 要写入的应用。
  required: true
Input:
  description: 要写入应用标准输入的数据。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `hassio.app_stdin`。一个基本示例如下：

{% example %}
action: |
  action: hassio.app_stdin
  data:
    app: core_ssh
    input:
      command: "restart"
{% endexample %}

使用应用的 slug，您可以在应用页面的 **Settings** > **Add-ons** 下找到它。

### YAML 中的选项

{% options_yaml %}
app:
  description: 要写入的应用的 slug。
  required: true
  type: string
input:
  description: 要写入应用标准输入的数据。
  required: true
  type: map
{% endoptions_yaml %}

## 了解更多

- 只有管理员才能运行此操作。
- 此操作仅在您运行 {% term "Home Assistant Operating System" %} 或 Supervised 安装方式时可用。在 {% term "Home Assistant Container" %} 或 {% term "Home Assistant Core" %} 上不可用。
- 应用必须正在运行，并且设计为从 stdin 读取数据。请查阅应用的文档以了解其期望的数据。

{% include actions/stuck.md %}

{% include actions/related.md %}
