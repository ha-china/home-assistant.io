---
description: 如何在 Home Assistant 中集成 Fido 数据使用量的说明。
ha_release: 0.39
ha_domain: fido
related:
  - docs: /docs/configuration/
    title: 配置文件
---

将您的 [Fido](https://www.fido.ca/) 账户信息集成到 Home Assistant 中。

## 配置

要启用此传感器，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: fido
    username: MYUSERNAME
    password: MYPASSWORD
    monitored_variables:
     - fido_dollar
     - balance
     - data_used
```

{% configuration %}
username:
  description: 您的 Fido 用户名（您的 Fido 电话号码或您的电子邮箱）。
  required: true
  type: string
password:
  description: 您的 Fido 密码。
  required: true
  type: string
number:
  description: 您的 Fido 电话号码（如果留空，将使用您的用户名）。
  required: false
  type: string
monitored_variables:
  description: 要监控的变量。
  required: true
  type: list
  keys:
    fido_dollar:
      description: 您的 Fido dollar 余额
    balance:
      description: 您的账户余额
    data_used:
      description: 当前已用数据量
    data_limit:
      description: 当前数据量上限
    data_remaining:
      description: 当前剩余数据量
    text_used:
      description: 已发送的短信（SMS）
    text_limit:
      description: 短信（SMS）上限
    text_remaining:
      description: 剩余短信（SMS）
    mms_used:
      description: 已发送的彩信（MMS）
    mms_limit:
      description: 彩信（MMS）上限
    mms_remaining:
      description: 剩余彩信（MMS）
    text_int_used:
      description: 已发送的国际短信
    text_int_limit:
      description: 国际短信上限
    text_int_remaining:
      description: 剩余国际短信
    talk_used:
      description: 已用通话时长
    talk_limit:
      description: 通话时长上限
    talk_remaining:
      description: 剩余通话时长
    other_talk_used:
      description: 其他已用通话时长（可能是国际通话）
    other_talk_limit:
      description: 其他通话时长上限
    other_talk_remaining:
      description: 其他剩余通话时长
{% endconfiguration %}
