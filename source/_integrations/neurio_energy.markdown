---
description: 将 Neurio 集成到 Home Assistant 的说明。
ha_release: 0.14
ha_domain: neurio_energy
related:
  - docs: /docs/configuration/
    title: 配置文件
---

将您的 [Neurio](https://neur.io/) 电表信息集成到 Home Assistant 中。要获取 API 密钥和密钥（secret），请登录您的 [Neurio 账户](https://my.neur.io/#settings/applications/register) 并注册一个应用程序。请注意，主页 URL 和回调 URL 是可选的。

要在您的安装中启用此 {% term integration %}，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: neurio_energy
    api_key: "CLIENT_ID"
    api_secret: "CLIENT_SECRET"
    sensor_id: "SENSOR_ID"
```

将会创建四个传感器，名称如下：

### 用电

- **Energy Usage**：当前有功功率使用量，单位为瓦特。每 10 秒更新一次。
- **Daily Energy Usage**：每日用电量，单位为千瓦时。每 2.5 分钟更新一次。

### 发电

- **Energy Production**：当前太阳能/发电功率，单位为瓦特。每 10 秒更新一次。
- **Daily Energy Production**：每日太阳能/发电量，单位为千瓦时。每 2.5 分钟更新一次。

发电传感器可用于监测连接到您的 Neurio 电表的太阳能电池板或其他发电来源。

{% configuration %}
api_key:
  description: 您的账户/应用程序的 API 密钥。
  required: true
  type: string
api_secret:
  description: 您的账户/应用程序的 API 密钥（secret）。
  required: true
  type: string
sensor_id:
  description: "传感器 ID，是一个十六进制数字，显示在 [PWRView 网页](https://mypwrview.generac.com/#settings/sensors) 上，例如 `0x0000XXXXXXXXXXXX`。"
  required: true
  type: string
{% endconfiguration %}
