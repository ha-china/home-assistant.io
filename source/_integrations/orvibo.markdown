---
description: 关于如何在 Home Assistant 中集成 Orvibo 插座的说明。
ha_release: 0.8
ha_domain: orvibo
---

{% caution %}
请注意，产品 ORVIBO Wi-Fi SMART SOCKET S20（LGS-20）因安全问题已被欧洲当局召回。更多信息请访问 [RAPEX 信息](https://ec.europa.eu/consumers/consumers_safety/safety_products/rapex/alerts/?event=viewProduct&reference=A12/1577/15&lng=en)。
{% endcaution %}

**Orvibo** {% term integration %} 集成（integration）允许您控制 Orvibo S20 Wi-Fi 智能插座。

{% include integrations/config_flow.md %}

如果 Home Assistant 无法发现您的开关，您可以手动配置它们。

{% configuration_basic %}
Host:
  description: "开关的主机名或 IP 地址（例如 192.168.1.2）。"
MAC address:
  description: "开关的 MAC 地址。此字段为可选。如果省略，{% term integration %} 集成将仅使用 Host 字段尝试发现并连接到开关。如果发现失败，则必须同时输入主机和 MAC 地址信息。"
{% endconfiguration_basic %}

## 故障排除

发现功能要求 Home Assistant 和 Orvibo 开关位于同一网络子网中。此外，如果开关处于休眠模式，发现可能会失败。在这种情况下，请尝试切换开关状态或对开关重新上电。如果发现仍然失败，您可以手动配置开关。
