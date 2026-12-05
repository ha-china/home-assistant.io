---
title: "启动应用程序"
action: fully_kiosk.start_application
domain: fully_kiosk
description: "在运行 Fully Kiosk Browser 的设备上启动应用程序。"
related_actions:
  - fully_kiosk.load_url
  - fully_kiosk.set_config
---

此动作会在运行 Fully Kiosk Browser 的设备上启动一个 Android 应用。

您可以通过应用的包名来引用它，例如 Fully Kiosk Browser 本身为 `de.ozerov.fully`。

{% include actions/ui_header.md %}

要从自动化或脚本中启动应用程序：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 来创建一个新的。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中，搜索并选择 **Fully Kiosk Browser: Start application**。
6. 选择要在其上启动应用程序的 **Device ID**。
7. 输入要启动的 **Application** 包名。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Device ID:
  description: 运行 Fully Kiosk Browser 的设备，用于在其上启动应用程序。
  required: true
Application:
  description: 要启动的应用程序的包名。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `fully_kiosk.start_application`：

{% example %}
action: |
  action: fully_kiosk.start_application
  data:
    device_id: a674c90eca95eca91f6020415de07713
    application: "de.ozerov.fully"
{% endexample %}

这会在所选设备上启动 Fully Kiosk Browser 应用。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 运行 Fully Kiosk Browser 的设备，用于在其上启动应用程序。
  required: true
  type: string
application:
  description: 要启动的应用程序的包名。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
