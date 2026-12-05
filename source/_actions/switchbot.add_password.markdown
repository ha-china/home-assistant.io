---
title: 添加密码
action: switchbot.add_password
domain: switchbot
description: "为 SwitchBot Keypad Vision 设备添加密码。"
---

**SwitchBot 蓝牙：添加密码**动作为 SwitchBot Keypad Vision 设备添加密码。添加后，该密码可用于在键盘上解锁关联的设备。

密码长度必须为 6 到 12 位数字。

{% include actions/ui_header.md %}

要从自动化或脚本中添加密码：

1. 进入 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**以新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **SwitchBot 蓝牙：添加密码**。
6. 选择**设备**并输入**密码**。
7. 选择**保存**。

### UI 中的选项

{% options_ui %}
Device:
  description: 要添加密码的 Keypad Vision 设备。
  required: true
Password:
  description: 一个 6 到 12 位数字的密码。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `switchbot.add_password`。一个基本示例如下：

{% example %}
action: |
  action: switchbot.add_password
  data:
    device_id: c2d01328efd261f586e56d914e3af07e
    password: "123456"
{% endexample %}

这会向所选的 Keypad Vision 设备添加密码 `123456`。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要添加密码的 Keypad Vision 设备的设备 ID。
  required: true
  type: string
password:
  description: >
    一个 6 到 12 位数字的密码。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 此动作适用于 SwitchBot Keypad Vision 设备。
- 密码长度必须为 6 到 12 位数字。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
