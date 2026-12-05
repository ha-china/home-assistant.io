---
title: "设置访客 Wi-Fi 密码"
action: fritz.set_guest_wifi_password
domain: fritz
description: "为 FRITZ!Box 上的访客 Wi-Fi 设置新密码。"
related_actions:
  - fritz.dial
---

使用此动作（action）为 FRITZ!Box 上的访客 Wi-Fi 设置新密码。当您想定期更换访客密码时，这非常实用，例如每周为访客生成一个新密码。

您可以提供自己的密码，也可以让 FRITZ!Box 为您生成一个。

只有拥有管理员权限的用户才能运行此动作。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中设置访客 Wi-Fi 密码：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在动作列表中，搜索并选择 **FRITZ!Box Tools: Set guest Wi-Fi password**。
6. 选择要配置的 **FRITZ!Box device**，并设置您想使用的其他选项。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
FRITZ!Box device:
  description: 要配置的 FRITZ!Box。
Password:
  description: 访客 Wi-Fi 的新密码，长度在 8 到 63 个字符之间。如果您不设置，将为您生成一个密码。
  required: false
Password length:
  description: 生成的密码长度，在 8 到 63 个字符之间。仅在您不提供密码时使用。默认为 12。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `fritz.set_guest_wifi_password`。一个基本示例如下：

{% example %}
action: |
  action: fritz.set_guest_wifi_password
  data:
    device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
{% endexample %}

这会生成一个 12 个字符的新密码。要设置您自己的密码，请将其添加到 data 中：

{% example %}
action: |
  action: fritz.set_guest_wifi_password
  data:
    device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    password: "MyGuestPassword"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要配置的 FRITZ!Box。
  required: true
  type: string
password:
  description: 访客 Wi-Fi 的新密码，长度在 8 到 63 个字符之间。如果您不设置，将为您生成一个密码。
  required: false
  type: string
length:
  description: 生成的密码长度，在 8 到 63 个字符之间。仅在您不提供密码时使用。默认为 12。
  required: false
  type: integer
{% endoptions_yaml %}

## 了解更多

- 如果您不提供密码，FRITZ!Box 默认会生成一个 12 个字符的密码。您可以使用密码长度选项来更改该长度。
- 密码长度必须在 8 到 63 个字符之间。

{% include actions/stuck.md %}

{% include actions/related.md %}
