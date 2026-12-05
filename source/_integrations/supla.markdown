---
description: 与 SUPLA-CLOUD 的 Web API 集成的说明
ha_release: 0.92
ha_domain: supla
---

**SUPLA** {% term integration %} 集成允许您在 Home Assistant 中使用 [SUPLA](https://supla.org/) 设备。

SUPLA-DEV 是一个开源的家庭自动化系统，适用于基于 Raspberry Pi、Arduino 或 ESP8266 的设备。它拥有自己的协议、固件以及市售设备，例如 [Zamel](https://supla.zamel.com/en/) 生产的产品。

目前仅支持卷帘（在 SUPLA 术语中称为 shutters）、大门、车库门和开关，但得益于全面且通用的 REST API，添加更多设备类型相当容易。

目前无法手动添加设备——所有设备都是从 SUPLA-CLOUD 的服务器或您自己的服务器上自动发现的。

如需获得基于 MQTT 自动发现的更完整的 Home Assistant 支持，请考虑（通过设置界面）将您的 Supla 设备切换到 MQTT。或者使用 [Supla Cloud](https://cloud.supla.org/integrations/mqtt-broker) 提供的 MQTT broker。

## 配置

要在您的安装中使用 SUPLA 设备，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 中：

```yaml
supla:
  servers:
    - server: "svr1.supla.org"
      access_token: "YOUR_ACCESS_TOKEN"
```

{% configuration %}
servers:
  description: 服务器配置列表。
  requires: true
  type: list
  keys:
    server:
      description: SUPLA-CLOUD 服务器的地址（IP 地址或 DNS 名称）；可以是[云端托管](https://cloud.supla.org)的实例，也可以是[自行托管](https://github.com/SUPLA/supla-cloud)的实例。
      required: true
      type: string
    access_token:
      description: 用于 REST API 配置的访问令牌。在 **Scopes** > **Channels** 下，至少需要启用 **Read** 和 **Action execution** 权限。令牌可以从 SUPLA-CLOUD 安全部分的 [Personal Access Token](https://cloud.supla.org/security/personal-access-tokens) 页面获取，或从您自己自行托管的实例获取。
      required: true
      type: string
{% endconfiguration %}
