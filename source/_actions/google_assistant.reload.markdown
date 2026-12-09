---
title: "重新加载 Google Home"
action: google_assistant.reload
domain: google_assistant
description: "从 YAML 重新加载手动配置的 Google Home 配置。"
---

**重新加载 Google Home** 动作会从 YAML 重新加载手动配置的 [Google Home](/home-assistant/integrations/google_assistant/) 配置。当你修改了 `configuration.yaml` 中的 `google_assistant` 部分（例如暴露了哪些实体（entity）、它们的名称和别名）之后，可以使用它来应用更改，而无需重启 Home Assistant。

如果你配置了 `service_account`，Home Assistant 随后会请求 Google [同步你的设备](/home-assistant/integrations/google_assistant/#utilize-device-sync)，这样 Google Home 应用就能立即显示更改。

只有拥有管理员权限的用户才能运行此动作。

{% include actions/ui_header.md %}

要在自动化（automation）或脚本（script）中使用此动作：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 新建一个。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Reload**。
6. 选择 **Save**。

你也可以从 {% my server_controls title="**Settings** > **Tools** > **YAML**" %} 重新加载 Google Home 配置。

此动作不支持目标（target）。在用户界面中，系统不会提示你选择区域（area）、设备（device）、实体或标签（label）。

### 用户界面中的选项

此动作在用户界面中没有额外选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `google_assistant.reload`：

{% example %}
action: |
  action: google_assistant.reload
{% endexample %}

### YAML 中的选项

此动作在 YAML 中没有额外选项。

## 了解更多

- 更改 `project_id` 或 `service_account` 需要重启。此动作会报告错误并保留当前配置。
- Google 仅在首次添加设备时使用 `room` 提示，因此更改它不会移动已经位于 Google Home 中的设备。
- 如果你的 YAML 配置无效，Home Assistant 会显示错误并保留当前的 Google Home 配置。
- 要从 YAML 配置中移除 `google_assistant`，请重启 Home Assistant。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：从仪表盘按钮重新加载

如果你经常编辑 Google Home 配置，可以在仪表盘（dashboard）上添加一个按钮来应用更改。此示例使用一个需要单独创建的 **Button** {% term helper %}（辅助元素）。

- **触发器**：State
  - **实体**：Reload Google Home（`input_button.reload_google_home`）
- **动作**：Reload

{% details "YAML example for reloading from a dashboard button" %}

{% example %}
automation: |
  alias: "Reload Google Home from a button"
  triggers:
    - trigger: state
      entity_id: input_button.reload_google_home
  actions:
    - action: google_assistant.reload
{% endexample %}

{% enddetails %}

### 自动化：每晚应用配置更改

如果你在文件编辑器中编辑 YAML 配置，又不想手动重新加载，可以每晚重新加载一次 Google Home。你的更改会在第二天早上之前显示在 Google Home 应用中。

- **触发器**：Time
  - **At**：03:00
- **动作**：Reload

{% details "YAML example for reloading every night" %}

{% example %}
automation: |
  alias: "Reload Google Home every night"
  triggers:
    - trigger: time
      at: "03:00:00"
  actions:
    - action: google_assistant.reload
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
