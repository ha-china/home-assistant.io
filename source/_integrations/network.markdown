---
description: Home Assistant 的网络配置
ha_release: 2021.6
ha_domain: network
---

**网络配置**（Network configuration）{% term integration %} 为 [Zeroconf](/home-assistant/integrations/zeroconf/) 等集成提供网络配置。可以通过 **{% my network title="Settings > System > Network" %}** 进行管理。要在 {% term "Home Assistant Operating System" %} 上更改主机名、IP 地址或 Wi-Fi 网络，请参阅 [Network](/home-assistant/docs/configuration/network/)。

**{% my general badge %}**

## 自动检测

自动检测基于 mDNS 广播地址（`224.0.0.251`）的系统路由下一跳。

如果下一跳具有非回环、非链路本地、非多播的地址，自动检测将使用与该下一跳对应的接口（通常称为默认接口）。

如果无法检测到下一跳，或者下一跳是回环地址，自动检测将使用所有具有非回环、非链路本地、非多播地址的接口。

## 配置

默认情况下，此集成处于启用状态，除非您已从配置中禁用或移除了 [`default_config:`](/home-assistant/integrations/default_config/) 行。如果是这种情况，以下示例展示了如何手动启用此集成：

将以下部分添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
network:
```
