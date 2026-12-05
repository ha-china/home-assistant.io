---
description: 关于如何使用 FinTS 传感器的说明。
ha_release: '0.70'
ha_domain: fints
related:
  - docs: /docs/configuration/
    title: 配置文件
---

通过 **FinTS** {% term integration %}（集成），您可以从银行获取账户信息。这只适用于支持 FinTS（又称 HBCI）标准的银行。FinTS 标准被许多德国银行使用。因此，如果您没有德国银行账户，这很可能对您不起作用。要了解您的银行是否支持 FinTS，请查看银行网站或致电其热线。

## 配置

要了解您的银行的配置信息，请查看其网站或致电其热线。不要使用您在互联网上找到的随机信息！由于您将银行账户信息存储在 Home Assistant 配置中：请确保此配置不被任何人访问。

对于您在该银行拥有的每个账户，都会创建一个单独的传感器。如果您在同一家银行有多个账户，您可以选择想要哪些账户，还可以为账户命名。

要启用 FinTS，请将以下行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: fints
    bank_identification_number: ID_FOR_YOUR_BANK
    username: YOUR_FINTS_USERNAME
    pin: YOUR_PIN
    url: URL_FOR_YOUR_BANK
```

{% configuration %}
name:
  description: 银行的名称。
  required: false
  type: string
bank_identification_number:
  description: 银行识别码，在大多数情况下是"Bankleitzahl"。
  required: true
  type: string
username:
  description: 您的 FinTS 用户名。
  required: true
  type: string
pin:
  description: 您的 FinTS PIN 码或密码。
  required: true
  type: string
url:
  description: 您银行的 FinTS 服务器的 URL。
  required: true
  type: string
accounts:
  description: 要显示的余额账户。如果未设置，则显示所有账户。
  required: false
  type: list
  keys:
    account:
      description: 余额账户的 IBAN。
      required: true
      type: string
    name:
      description: 使用此字段为账户起一个有意义的名称。
      required: false
      type: string
holdings:
  description: 您银行的持仓账户。如果未设置，则显示所有账户。
  required: false
  type: list
  keys:
    account:
      description: 经典账号。
      required: true
      type: string
    name:
      description: 使用此字段为账户起一个有意义的名称。
      required: false
      type: string
{% endconfiguration %}
