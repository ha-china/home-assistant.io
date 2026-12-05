---
description: 关于如何使用 Fortinet FortiOS 在 Home Assistant 中跟踪设备的说明。
ha_release: 0.97
ha_domain: fortios
related:
  - docs: /docs/configuration/
    title: 配置文件
---

FortiOS 在线检测（presence detection）使 Home Assistant 能够跟踪连接到 [Fortinet](https://www.fortinet.com) FortiGate 上具有 MAC 地址的设备。

该{% term integration %}依赖于 [fortiosapi](https://pypi.org/project/fortiosapi/)。它已在运行 FortiOS v. 6.4.x（最高 6.4.8）、7.0.x（最高 7.0.4）和 7.2.0 的 FortiGate 硬件设备和 FortiGate VM 上通过验证。  
支持的最低版本为 FortiOS 6.4.3。

所有被 FortiGate 识别出具有 MAC 地址的设备都会被跟踪，这包括以太网和 Wi-Fi 设备，包括通过 LLDP 检测到的设备。

该{% term integration %}基于 Home Assistant 的 `device_tracker` 平台。

### 配置示例

此示例将 FortiOS{% term integration %}用作设备跟踪器（device tracker），使用 API 令牌且不验证 SSL 证书。
将以下内容添加到您的{% term "`configuration.yaml`" %}文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml
device_tracker:
  - platform: fortios
    host: YOUR_HOST
    token: YOUR_API_USER_KEY
```

{% configuration %}
host:
  description: FortiGate 的主机名或 IP 地址。可选地，可以像这样添加端口名称 "10.10.10.10:443"。如果添加了端口号，请记住使用引号。
  required: true
  type: string
token:
  description: "有关如何创建 API 令牌，请参阅：[Generate an API token for FortiOS](https://docs.fortinet.com/document/forticonverter/6.2.0/online-help/866905/connect-fortigate-device-via-api-token)。此集成只需要对 FortiGate 的读取权限，因此请将 API 用户配置为仅具有有限的只读权限。"
  required: true
  type: string
verify_ssl:
  description: 是否应验证 SSL 证书。在大多数家庭场景中，用户没有经过验证的证书。
  required: false
  type: boolean
  default: false
{% endconfiguration %}
