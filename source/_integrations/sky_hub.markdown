---
description: 将 Sky Hub 路由器集成到 Home Assistant 的说明。
ha_release: 0.37
ha_domain: sky_hub
---

**Sky Hub** {% term integration %} 集成通过查看连接到 [Sky Hub 路由器](https://www.sky.com/shop/broadband-talk/sky-hub/) 的设备来提供在线检测（presence detection）。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "路由器的主机名或 IP 地址，例如 `192.168.1.254`。"
{% endconfiguration_basic %}

## 支持的功能

对于发现的每台连接到路由器的设备，该集成都会创建一个 {% term "device tracker" %} 实体，用于显示该设备是在家还是离开。每个实体还会公开设备的主机名和 MAC 地址。

设备跟踪器实体默认处于[禁用状态](/home-assistant/docs/configuration/customizing-devices/#disabling-or-enabling-an-entity)，除非其 MAC 地址与 Home Assistant 已知的设备匹配。请启用您想要用于在线检测的实体。

有关如何配置要跟踪的人员的说明，请参阅[设备跟踪器集成页面](/home-assistant/integrations/device_tracker/)。

## 数据更新

该集成每 30 秒{% term polling "polling 轮询" %}一次 Sky Hub 路由器。

## 故障排除

{% details "某些设备跟踪器缺失或不再更新" %}

### 症状："Remove leftover known devices for Sky Hub"

Home Assistant 显示一个标题为 **Remove leftover known devices for Sky Hub** 的修复问题，并且该集成创建的部分设备跟踪器缺失或已停止更新。

#### 描述

该集成的早期版本将跟踪的设备存储在 `known_devices.yaml` 文件中。虽然该集成现在直接创建自己的实体，但该文件中遗留的条目仍保留相同的实体 ID。因此，Home Assistant 在启动时会丢弃这些新实体。

#### 解决方法

1. 打开位于 Home Assistant 配置目录中的 `known_devices.yaml` 文件（与您的 {% term "`configuration.yaml`" %} 文件位于同一目录）。
2. 删除修复问题中列出的特定条目。
3. 重启 Home Assistant。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
