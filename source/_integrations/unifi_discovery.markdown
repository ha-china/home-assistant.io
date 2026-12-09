---
description: 使用 UniFi Discovery 协议发现网络中的 UniFi 设备。
ha_release: '2026.5'
ha_domain: unifi_discovery
---

**UniFi Discovery** {% term integration %} 集成使用 UniFi Discovery 协议扫描本地网络中的 UniFi 设备。发现的设备会被自动转发到相应的集成（integration），例如 [UniFi Access](/home-assistant/integrations/unifi_access/)、[UniFi Network](/home-assistant/integrations/unifi/) 和 [UniFi Protect](/home-assistant/integrations/unifiprotect/)，以便进行设置。被发现的集成会显示在配置面板中集成页面的“已发现”部分。

这是一个在后台运行的系统集成。它本身不会创建任何实体（entity），而是作为基于 UniFi 的集成的中央发现提供者。

## 发现的工作原理

当 Home Assistant 启动时，此集成会开始使用 UniFi 发现协议扫描本地网络中的 UniFi 设备，类似于 UniFi Network 应用查找设备的方式。此扫描每 60 分钟重复一次。此外，该集成还会监听通过 DHCP（使用已知的 Ubiquiti MAC 地址前缀）和 SSDP（来自 UniFi 主机的 UPnP 通告）加入网络的设备。

当发现设备时，该集成会检查设备所通告的服务，并为匹配的 Home Assistant 集成创建发现流程。例如，运行 UniFi Protect 的设备会触发 [UniFi Protect](/home-assistant/integrations/unifiprotect/) 集成的发现流程。

## 配置

此 {% term integration %} 集成默认启用，除非您已从配置中禁用或移除了 [`default_config:`](/home-assistant/integrations/default_config/) 行。如果是这种情况，以下示例展示了如何手动启用此集成：

```yaml
# Example configuration.yaml entry
unifi_discovery:
```

## 被发现的集成

以下集成会被 UniFi Discovery 集成自动发现：

- [UniFi Access](/home-assistant/integrations/unifi_access/)
- [UniFi Network](/home-assistant/integrations/unifi/)
- [UniFi Protect](/home-assistant/integrations/unifiprotect/)
