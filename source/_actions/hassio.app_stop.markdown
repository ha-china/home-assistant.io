---
title: "停止应用"
action: hassio.app_stop
domain: hassio
description: "停止一个 Home Assistant 应用。"
related_actions:
  - hassio.app_start
  - hassio.app_restart
  - hassio.app_stdin
---

使用此动作停止正在运行的 {% term app %}。一个常见用法是将其与 **启动应用** 配对，使应用只在实际需要的时间段内运行。

{% include actions/ui_header.md %}

要在自动化或脚本中停止一个应用：

1. 进入 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Home Assistant Supervisor: 停止应用**。
6. 选择要停止的 **应用**。
7. 选择 **保存**。

### 界面中的选项

{% options_ui %}
App:
  description: 要停止的应用。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `hassio.app_stop`。一个基本示例如下：

{% example %}
action: |
  action: hassio.app_stop
  data:
    app: core_ssh
{% endexample %}

使用应用的 slug，您可以在应用页面的 **设置** > **附加组件** 下找到它。

### YAML 中的选项

{% options_yaml %}
app:
  description: 要停止的应用的 slug。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 只有管理员才能运行此动作。
- 此动作仅在您运行 {% term "Home Assistant Operating System" %} 或 Supervised 安装方式时可用。在 {% term "Home Assistant Container" %} 或 {% term "Home Assistant Core" %} 上不可用。

{% include actions/more_examples.md %}

### 自动化：早上停止下载应用

在早上停止下载客户端，以免它与您白天的网络使用争抢带宽。

- **触发器**：时间，07:00
- **动作**：Home Assistant Supervisor: 停止应用
  - **应用**：`a0d7b954_transmission`

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Stop downloads in the morning"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: hassio.app_stop
      data:
        app: a0d7b954_transmission
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
