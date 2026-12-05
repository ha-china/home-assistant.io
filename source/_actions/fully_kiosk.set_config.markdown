---
title: "设置配置"
action: fully_kiosk.set_config
domain: fully_kiosk
description: "在 Fully Kiosk Browser 上设置一个配置参数。"
related_actions:
  - fully_kiosk.load_url
  - fully_kiosk.start_application
---

此动作会更改设备上 Fully Kiosk Browser 的众多配置参数之一。

您可以在 Fully Kiosk Browser 远程管理面板中选择 **Show keys** 按钮，查看可用键的列表。

{% include actions/ui_header.md %}

要从自动化或脚本中设置配置参数：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 新建一个。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Fully Kiosk Browser: Set configuration**。
6. 选择要更改参数的 **Device ID**。
7. 输入要设置的 **Key** 和 **Value**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Device ID:
  description: 运行 Fully Kiosk Browser 且要更改其参数的设备。
  required: true
Key:
  description: 要设置的配置参数。
  required: true
Value:
  description: 要为该配置参数设置的值。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `fully_kiosk.set_config`：

{% example %}
action: |
  action: fully_kiosk.set_config
  data:
    device_id: a674c90eca95eca91f6020415de07713
    key: "motionSensitivity"
    value: "90"
{% endexample %}

这会将所选设备的移动灵敏度设置为 `90`。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 运行 Fully Kiosk Browser 且要更改其参数的设备。
  required: true
  type: string
key:
  description: 要设置的配置参数。
  required: true
  type: string
value:
  description: 要为该配置参数设置的值。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
