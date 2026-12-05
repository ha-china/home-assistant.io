---
title: "启动应用"
action: hassio.app_start
domain: hassio
description: "启动一个 Home Assistant 应用。"
related_actions:
  - hassio.app_stop
  - hassio.app_restart
  - hassio.app_stdin
---

使用此动作启动已安装的 {% term app %}。一个常见的用法是只在需要时启动应用，例如在晚上启动下载客户端，早上再将其停止。

{% include actions/ui_header.md %}

要从自动化或脚本中启动应用：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Home Assistant Supervisor: Start app**。
6. 选择要启动的 **App**。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
App:
  description: 要启动的应用。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `hassio.app_start`。一个基本示例如下：

{% example %}
action: |
  action: hassio.app_start
  data:
    app: core_ssh
{% endexample %}

使用应用的 slug，您可以在应用页面的 **Settings** > **Add-ons** 下找到它。

### YAML 中的选项

{% options_yaml %}
app:
  description: 要启动的应用的 slug。
  required: true
  type: string
{% endoptions_yaml %}

## 相关信息

- 只有管理员才能运行此动作。
- 此动作仅在您运行 {% term "Home Assistant Operating System" %} 或 Supervised 安装方式时可用。在 {% term "Home Assistant Container" %} 或 {% term "Home Assistant Core" %} 上不可用。

{% include actions/more_examples.md %}

### 自动化：在晚上启动下载应用

在夜间互联网连接较空闲时启动下载客户端。

- **触发器**：时间，23:00
- **动作**：Home Assistant Supervisor: Start app
  - **App**：`a0d7b954_transmission`

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Start downloads at night"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: hassio.app_start
      data:
        app: a0d7b954_transmission
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
