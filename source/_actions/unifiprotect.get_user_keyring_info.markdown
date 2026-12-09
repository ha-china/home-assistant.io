---
title: 获取用户钥匙串信息
action: unifiprotect.get_user_keyring_info
domain: unifiprotect
response: required
description: "返回 UniFi Protect 用户及其 NFC 和指纹密钥信息。"
---

通过此动作（action），您可以获取 UniFi Protect 实例已知的用户列表，以及他们的 NFC 和指纹关联信息。它以[响应数据](/home-assistant/docs/automation/action/#action-response-data)的形式返回信息，因此您可以在自动化中使用它，例如在特定人员使用指纹解锁门时做出反应。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 开始创建新的。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器（trigger）。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **UniFi Protect: Get user keyring info**。
6. 从您想要读取的 UniFi Protect 实例中选择一个设备。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
UniFi Protect NVR:
  description: 来自您想要读取钥匙串信息的 UniFi Protect 实例中的任意设备。当您有多个 Protect 实例时，这一点很重要。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `unifiprotect.get_user_keyring_info`。一个基本示例如下：

{% example %}
action: |
  action: unifiprotect.get_user_keyring_info
  data:
    device_id: 1234567890abcdef1234567890abcdef
  response_variable: keyring
{% endexample %}

`response_variable` 保存返回的钥匙串信息，以便稍后在您的脚本或自动化中使用。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 来自您想要读取钥匙串信息的 UniFi Protect 实例中任意设备的 ID。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

此动作返回一个 `users` 列表。每个用户包含：

- `full_name`：用户的全名。
- `user_status`：用户的状态，例如 `ACTIVE`。
- `ulp_id`：唯一的 UniFi 用户 ID。
- `keys`：与该用户关联的密钥列表。每个密钥的 `key_type` 为 `nfc` 或 `fingerprint`，并带有 `nfc_id` 或 `fingerprint_id`。

```yaml
users:
  - full_name: User One
    user_status: ACTIVE
    ulp_id: d23e27e0-a32a-41e5-9424-be646330c2d5
    keys: []
  - full_name: User Two
    user_status: ACTIVE
    ulp_id: a243ffdb-3ab2-4186-b2fe-0b53ccb29f24
    keys:
      - key_type: nfc
        nfc_id: ABCDEF12
      - key_type: fingerprint
        fingerprint_id: "1"
```

## 其他须知

- 没有注册任何 NFC 或指纹密钥的用户将返回空的 `keys` 列表。
- 您可以将 `fingerprint_id` 或 `nfc_id` 与有人解锁门时报告的值进行匹配，这样您的自动化就能知道是谁解锁的。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
