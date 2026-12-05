---
description: 如何将 ASUSWRT 集成到 Home Assistant 的说明。
ha_release: 0.83
ha_domain: asuswrt
---

**ASUSWRT** {% term integration %} 可以将 Home Assistant 连接到运行 ASUSWRT 固件的 ASUS 路由器。

目前 Home Assistant 支持以下设备类型：

- **在线检测（Presence Detection）** - ASUSWRT 平台通过查看连接到基于 ASUSWRT 的路由器的设备来提供在线检测。
- **传感器（Sensor）** - ASUSWRT 传感器平台允许您在 Home Assistant 中从 ASUS 路由器获取信息。

{% include integrations/config_flow.md %}

{% important %}
如果您选择使用 `protocol: telnet`，则需要在路由器上启用 telnet。
{% endimportant %}

### 传感器配置

这些传感器会自动创建并关联到路由器设备：

- 已连接设备传感器
- 下载传感器（unit_of_measurement: Gigabyte - *每日累计*）
- 下载速度传感器（unit_of_measurement: Mbit/s）
- 上传传感器（unit_of_measurement: Gigabyte - *每日累计*）
- 上传速度传感器（unit_of_measurement: Mbit/s）
- 负载平均值传感器（1分钟、5分钟、15分钟）
- 温度传感器（2 GHz、5 GHz、6 GHz、CPU）。只会创建您的路由器上可用的温度传感器。

如果集成配置为使用 http(s) 协议，还将提供以下传感器：

- CPU 使用率传感器（总体和单核的百分比）
- 内存使用率传感器（百分比）
- 可用内存传感器（Megabyte）
- 已用内存传感器（Megabyte）
- 上次启动传感器（Timestamp）
- 运行时间传感器（HH:MM:SS）

默认情况下，集成会为 HA 已通过其他集成了解的设备创建**已启用**的设备追踪器（Device Tracker）实体。ASUSWRT 集成会为网络上的其他设备创建**已禁用**的 device_tracker 实体，用户可以在 Home Assistant 图形界面中手动启用它们：前往 设置 > 设备与服务 > 实体。按 集成 = ASUSWRT 过滤。按 状态 = 已禁用 过滤。现在您应该能看到已禁用的 device_tracker 实体，并可以根据需要逐个启用它们。

{% include integrations/option_flow.md %}
{% configuration_basic %}
Consider home:
  description: 在将已断开连接的设备视为 `not at home`（不在家）之前必须经过的秒数。
Track unknown:
  description: 启用此选项以同时追踪没有名称的设备。名称将被 MAC 地址取代。
Interface:
  description: 您想要获取统计信息的接口（例如 eth0、eth1 等）。
Dnsmasq:
  description: 路由器中 `dnsmasq.leases` 文件的位置。
Require IP:
  description: 设备是否必须具有 IP（此选项仅适用于接入点模式）。
{% endconfiguration_basic %}

{% note %}
如果您不想自动追踪新检测到的设备，请禁用集成系统选项 `Enable new added entities`
{% endnote %}

## Padavan 自定义固件（rt-n56u 项目）

[rt-n56u 项目](https://bitbucket.org/padavan/rt-n56u) 并不会将 `dnsmasq.leases` 存储在 `/var/lib/misc/` 中，而 `asuswrt` 是在该位置存储用于追踪已连接设备的文件。不过，通过将 `dnsmasq` 选项设置为 `/tmp`，此集成仍然可以与 rt-n56u 项目一起使用。

要收集 `WAN` 端口的统计信息，请将 `interface` 选项设置为 `eth3`，这是 rt-n56u 项目使用的接口。
