---
description: 在 Home Assistant 中集成 Atome Linky 的用电数据。
ha_release: 0.99
ha_domain: atome
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Atome Linky** {% term integration %} 会从 [Direct Energy Atome 电表](https://total.direct-energie.com/particuliers/electricite/compteur-linky/atome) 获取您家的用电量。
这个特殊的小设备连接到 Linky 电表，并将实时数据发送到云平台。

由于该 API 没有官方文档，此集成会从 Atome 移动应用中使用的 API 获取数据，[该 API 托管在此处](https://esoftlink.esoftthings.com/)。

## 配置

要使用它，您需要直接从“Total Direct Energie”移动应用订购该设备。然后您需要跟进安装流程（Atome 应用中有所说明）。
配置（见下文）需要您在初始化 Atome 设备时创建的 Atome 用户名和密码。

接下来，将 Atome 传感器添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: atome
    username: YOUR_ATOME_USERNAME
    password: YOUR_ATOME_PASSWORD
```

{% configuration %}
username:
  description: Atome 账户用户名。
  required: true
  type: string
password:
  description: Atome 账户密码。
  required: true
  type: string
{% endconfiguration %}
