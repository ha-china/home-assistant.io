---
description: 将 Midea CCM15 模块集成到 Home Assistant 的说明。
ha_release: 2024.1
ha_domain: ccm15
---

**CCM15** {% term integration %} 允许您将 [Midea CCM15](https://mbt.midea.com/hvac-goods/midea-products-category/vrfs/vrf-controller/central-controller-ccm-15) 设备集成到 Home Assistant 中。

目前 Home Assistant 支持以下设备类型：

- [配置](#configuration)
- [气候](#climate)

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "CCM15 控制器的主机名或 IP 地址。"
Port:
  description: "控制器 HTTP 接口的 TCP 端口。默认为 `80`。"
{% endconfiguration_basic %}

## 气候

每个数据控制器最多可支持 64 个 `climate` 设备。

## 数据更新

该集成 {% term polling polls %} 每 30 秒轮询一次 CCM15 控制器。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
