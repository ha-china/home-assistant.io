---
title: "重启应用"
action: hassio.app_restart
domain: hassio
description: "重启一个 Home Assistant 应用。"
related_actions:
  - hassio.app_start
  - hassio.app_stop
  - hassio.app_stdin
---

使用此动作重启一个正在运行的 {% term app %}。常见用途是按计划重启应用，或在应用停止响应时将其恢复，而无需重启整个 Home Assistant。

{% include actions/ui_header.md %}

要从自动化或脚本中重启应用：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Home Assistant Supervisor: Restart app**。
6. 选择要重启的 **App**。
7. 选择 **Save**。

### UI 中的选项

{% options_ui %}
App:
  description: 要重启的应用。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `hassio.app_restart`。一个基本示例如下：

{% example %}
action: |
  action: hassio.app_restart
  data:
    app: core_ssh
{% endexample %}

使用应用的 slug，您可以在应用页面的 **Settings** > **Add-ons** 下找到它。

### YAML 中的选项

{% options_yaml %}
app:
  description: 要重启的应用的 slug。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 只有管理员才能运行此动作。
- 此动作仅在您运行 {% term "Home Assistant Operating System" %} 或 Supervised 安装方式时可用。在 {% term "Home Assistant Container" %} 或 {% term "Home Assistant Core" %} 上不可用。

{% include actions/more_examples.md %}

### 自动化：每晚重启一个应用

每天重启一次应用，以保持其平稳运行。

- **Trigger**：Time，时间为 04:00
- **Action**：Home Assistant Supervisor: Restart app
  - **App**：`core_mosquitto`

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Nightly app restart"
  triggers:
    - trigger: time
      at: "04:00:00"
  actions:
    - action: hassio.app_restart
      data:
        app: core_mosquitto
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
