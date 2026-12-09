---
description: 配置 Tilt Pi 的说明。
ha_release: '2025.7'
ha_domain: tilt_pi
related:
  - url: https://tilthydrometer.com/collections/tilt-pi
    title: Tilt Pi 产品页面
---

**Tilt Pi** {% term integration %} 集成允许您将 Tilt Pi 连接到 Home Assistant，以自动发现 Tilt Hydrometer 设备。

Tilt Pi 是一款基于 Raspberry Pi 的设备，可以从 Tilt Hydrometer 读取数据并通过网络进行广播。Tilt Pi 可用于监测啤酒、葡萄酒、苹果酒及其他饮品的发酵过程。

Tilt Pi 的优势在于，它可以放置在比 Tilt Hydrometer 本身信号接收更好的位置，从而实现更可靠的数据采集。

{% note %}
如果您只有 Tilt Hydrometer 而没有 Tilt Pi，请考虑使用 [Tilt Hydrometer 集成](/home-assistant/integrations/tilt_ble)。
{% endnote %}

## 前提条件

1. 拥有一台安装了 Tilt Pi 软件的 Raspberry Pi。
2. 在 Tilt Pi 的信号范围内放置一个 Tilt Hydrometer。
3. 知道 Tilt Pi 的 IP 地址或主机名。

{% include integrations/config_flow.md %}
{% configuration_basic %}
Host:
    description: "Tilt Pi 的主机名或 IP 地址。"
Port:
    description: "Tilt Pi 的端口。默认端口为 1880。"
{% endconfiguration_basic %}

## 支持的功能

### 实体

添加集成后，您可以将 Tilt Pi 设备添加到 Home Assistant 中。如果找到了 Tilt Pi，并且其信号范围内有 Tilt Hydrometer，则会为每个 Tilt Hydrometer 创建实体。

然后，您可以在自动化、脚本、仪表盘和其他集成中使用这些实体。

#### 传感器

- **Tilt Hydrometer 温度**
  - **描述**：Tilt Hydrometer 的当前温度。
  - **实体名称**：`tilt_<tilt-pi-color>_temperature`

- **Tilt Hydrometer 比重**
  - **描述**：Tilt Hydrometer 的当前比重。
  - **实体名称**：`tilt_<tilt-pi-color>_gravity`

## 数据更新

Tilt Pi 集成每 60 秒{% term polling "polling 轮询" %}一次 Tilt Pi 以获取数据。此间隔目前不可配置。

## 支持的设备

以下设备已知可被该集成支持：

- [Tilt™ Pi v2 Bookworm May24](https://tilthydrometer.com/collections/tilt-pi/products/tilt-pi-v2-bookworm-may24-raspberry-pi-sd-card-image-download)

## 移除集成

此集成遵循标准的集成移除流程，无需执行任何额外步骤。

{% include integrations/remove_device_service.md %}
