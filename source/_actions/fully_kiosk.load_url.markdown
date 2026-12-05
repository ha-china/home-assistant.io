---
title: "加载 URL"
action: fully_kiosk.load_url
domain: fully_kiosk
description: "在 Fully Kiosk Browser 上加载 URL。"
related_actions:
  - fully_kiosk.set_config
  - fully_kiosk.start_application
---

此操作指示 Fully Kiosk Browser 在您的设备上打开特定的网址。

{% include actions/ui_header.md %}

要从自动化或脚本中加载 URL：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建** 以开始新建一个。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Fully Kiosk Browser: Load URL**。
6. 选择要加载 URL 的 **设备 ID**。
7. 输入要加载的 **URL**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Device ID:
  description: 运行 Fully Kiosk Browser 并要在其上加载 URL 的设备。
  required: true
URL:
  description: 要加载的 URL。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此操作引用为 `fully_kiosk.load_url`：

{% example %}
action: |
  action: fully_kiosk.load_url
  data:
    device_id: a674c90eca95eca91f6020415de07713
    url: "https://www.home-assistant.io"
{% endexample %}

这会在所选设备上打开 Home Assistant 网站。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 运行 Fully Kiosk Browser 并要在其上加载 URL 的设备。
  required: true
  type: string
url:
  description: 要加载的 URL。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
