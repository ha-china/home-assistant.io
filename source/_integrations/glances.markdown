---
description: 将 Glances 传感器集成到 Home Assistant 的说明。
ha_release: 0.7.3
ha_domain: glances
---

**Glances** {% term integration %} 集成允许您监控由 [Glances](https://github.com/nicolargo/glances) API 提供的系统信息。这使您能够跟踪远程主机并在 Home Assistant 中显示其统计数据。

## 设置

{% important %}
对 Glances API 版本 2 的支持已被弃用。建议将您的 Glances 服务器升级到版本 3。升级后，请重新加载集成以重新连接。
{% endimportant %}

这些传感器需要在主机上以 [Web 服务器模式](https://glances.readthedocs.io/en/latest/quickstart.html#web-server-mode) 运行一个 `glances` 实例。支持的最低 `glances` 版本为 2.3。

有关自动启动 `glances` 的详细信息，请参阅 [通过 Systemd 启动 Glances](https://github.com/nicolargo/glances/wiki/Start-Glances-through-Systemd)。


{% include integrations/config_flow.md %}

## 集成实体

如果平台中可用，Glances 集成将添加以下传感器：

- 对于每个检测到的磁盘（或挂载点），将创建以下传感器：
  - disk_use_percent：已用磁盘空间的百分比。
  - disk_use：已用磁盘空间。
  - disk_free：可用磁盘空间。
  - disk_size：磁盘总大小。
- 对于每个检测到的物理磁盘，将创建以下传感器：
  - diskio_read：从设备读取数据的平均速率，单位为每秒兆字节。
  - diskio_write：写入设备数据的平均速率，单位为每秒兆字节。
- memory_use_percent：已用内存的百分比。
- memory_use：已用内存。
- memory_free：可用内存。
- swap_use_percent：已用交换空间的百分比。
- swap_use：已用交换空间。
- swap_free：可用交换空间。
- processor_load：负载。
- process_running：正在运行的进程数。
- process_total：进程总数。
- process_thread：线程数。
- process_sleeping：处于休眠状态的进程数。
- cpu_use_percent：已用 CPU 的百分比。
- sensor_temp：为每个提供温度的设备创建的温度传感器（取决于平台）。
- docker_active：活跃 Docker 容器的数量。
- docker_cpu_use：Docker 容器的总 CPU 使用率百分比。
- docker_memory_use：Docker 容器使用的总内存。
- 对于每个检测到的 RAID，将创建以下传感器：
  - raid_available：RAID 可用设备的数量。
  - raid_used：RAID 已使用设备的数量。
- 对于每个检测到的网络接口，将创建以下传感器：
  - network_rx：自上次更新以来接收数据的平均速率，单位为每秒兆比特。
  - network_tx：自上次更新以来发送数据的平均速率，单位为每秒兆比特。
- 对于每个检测到的 GPU（显卡），将创建以下传感器：
  - memory_use：已用可用 VRAM 的百分比。
  - processor_use：GPU 处理器的负载百分比。
  - temperature：GPU 报告的温度，单位为摄氏度。
  - fan_speed：GPU 风扇的转速百分比。
- uptime：服务器运行时间。

并非所有平台都能提供所有指标。例如，GPU 传感器需要安装 py3nvml Python 包，CPU 温度传感器需要在 Ubuntu 中安装并配置 `lmsensors`，并且在其他平台上可能完全不可用。
