---
description: Ubiquiti UISP airOS 集成。
ha_release: 2025.8
ha_domain: airos
---

Ubiquiti <abbr title="Ubiquity Internet Service Provider">UISP</abbr> 系列的[无线](https://techspecs.ui.com/uisp/wireless)产品提供了一套全面的设备，专门用于互连不同的地点。只要这些 airOS 设备之间能够相互“看到”，且中间没有（或仅有少量）建筑物或树木等障碍物，就可以建立稳定、高带宽的“波束”。即使是他们最具性价比的设备，也能实现高达 450 Mbps 的真实 TCP/IP 吞吐量，并在长达 10 公里的范围内保持可靠的链路！

一个常见的用例是在建筑物、远程站点、邻居之间，甚至您的小屋之间建立无线 <abbr title="Point-to-Point">PtP</abbr>（点对点）或 <abbr title="Point-to-Multi-Point">PtMP</abbr>（点对多点）链路。当传统的光纤或铜缆网络布线不切实际，或者距离对铜缆来说太远时，这具有极大的优势。只要 airOS 设备之间存在<abbr title="Line-of-sight">LoS</abbr>（视距），就可以建立稳定、高带宽的“波束”，无需任何额外的基础设施。相比通过接入点（Access Point）网状组网来扩展 WiFi 覆盖范围，这可能是一种改进，因为网状组网可能会降低您 WiFi 网络的容量和性能。

Home Assistant 目前支持以下平台：

- [二进制传感器](#binary-sensor)
- [按钮](#button)
- [传感器](#sensor)
- [更新](#update)

此集成允许用户将网络指标和状态直接拉取到他们的 Home Assistant 仪表盘中，从而在智能家居生态系统中实现高级自动化、通知以及全面的网络监控。

{% note %}
Ubiquiti UISP 产品无法通过其广受欢迎的 [UniFi](/home-assistant/integrations/unifi/) 软件进行管理。它们通常使用网页浏览器、UISP 移动应用或 UISP 平台（云端或[自托管](https://help.uisp.com/hc/en-us/articles/22591008678039-UISP-First-Time-Setup-Installation)）进行配置。
{% endnote %}

## 前提条件

此集成仅支持运行 airOS 6 或 8，并且已经使用浏览器或 UISP 应用配置过的设备。

{% include integrations/config_flow.md %}

## 支持的设备

虽然对于支持哪些运行 airOS 固件版本 6 或 8 的设备没有已知限制，但以下列出的设备已有成功使用的报告。

您有可以正常使用的设备吗？我们非常乐意听取[您的使用体验](#feedback_section)，以便将其添加到此列表中！

### airOS 固件 6

- NanoStation M5 (NSM5)
- NanoStation M5 loco (LocoM5)

### airOS 固件 8

- LiteAP GPS (LAP-GPS)
- LiteBeam 5AC (LBE-5AC-GEN2)
- NanoBeam 5AC (NBE-5AC-Gen2)
- NanoStation 5AC Loco (Loco5AC)
- PowerBeam 5AC：620 (PBE-5AC-620) 和 Gen2 (PBE-5AC-Gen2)


## 运行角色

根据设备的放置位置，它将被配置为作为中心设备的“接入点”（AP），或作为客户端连接的“工作站”（Station）。一个 AP 可以连接多个工作站，而一个工作站通常只连接到一个 AP。

特别是对于工作站，它们可以以“桥接”（Bridge）或“路由”（Router）角色运行：

- 在“桥接”模式下，这是默认且最常见的配置

  - airOS 设备只是桥接无线和有线连接。简单来说，它就像一根透明的网线，对工作站和 <abbr title="Access Point">AP</abbr> 两侧的设备都是不可见的。
  - 此模式非常适合扩展网络的覆盖范围，而无需引入新的子网或管理额外的路由。

- 在“路由”模式下，airOS 设备

  - 充当一个小型路由器，执行 <abbr title="Network Address Translation">NAT</abbr>（网络地址转换），并为连接到其 <abbr title="Local Area Network">LAN</abbr>（局域网）端口的设备提供 <abbr title="Dynamic Host Configuration Protocol">DHCP</abbr> 服务。
  - 还可以配置为 <abbr title="Point-to-Point Protocol over Ethernet">PPPoE</abbr> 客户端，通过中央 <abbr title="Point-to-Point Protocol over Ethernet">PPPoE</abbr> 服务器进行身份验证，以获取其 IP 地址、网关和其他网络设置。

在桥接模式和路由模式之间进行选择取决于网络架构，以及该设备是用于扩展现有网络（桥接）还是创建新的子网（路由）。

## 按钮

### 重启

[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)，可以启用以提供一个重启设备的按钮。

## 传感器

### 网络角色

指示设备在您网络中的角色，即“bridge”（桥接）或“router”（路由）（更多信息请参阅[运行角色](#operating-roles)）。

### 无线频率

为此设备设置的基础频率。

### 无线 SSID

此设备使用的 <abbr title="Service Set Identifier">SSID</abbr>（即无线网络名称）。

### 下载容量与上传容量

指示设备之间下载和上传的估计最大链路容量（带宽）。

### 接收吞吐量与发送吞吐量。

这些传感器显示此设备的实际数据传输速率（接收和发送）。

### 天线增益

设备天线的性能，单位为 <abbr title="decibels">dB</abbr>（分贝）。请参阅 Wikipedia 上的 [Gain](https://en.wikipedia.org/wiki/Gain_(antenna))。

## 更新

支持为运行固件 v8 的设备进行固件更新。会提供指向发行说明的链接，我们强烈建议您查阅这些说明，以避免出现不可预见的后果。从 Home Assistant 启动更新将下载可用的固件并开始在设备上安装。

{% important %}
更新固件会中断连接。请务必查阅发行说明以确认兼容性，并遵循 Ubiquiti 为您的本地和远程设备推荐的任何升级顺序。
请先更新正确的一侧，以避免失去对远程设备的访问权限，尤其是当它在物理上距离很远或难以现场排查时。
{% endimportant %}

## 数据更新

设备数据每 60 秒轮询一次。固件可用性每天检查一次。

## 示例

### 检测链路劣化

由于两个工作站之间需要保持<abbr title="Line-of-Sight">LoS</abbr>（视距），它们之间的距离越远，路径偶尔被遮挡的可能性就越大。建筑工地的起重机可能会挡住路径，或者您当地的窗户清洁工可能轻微碰到了您的接入点，导致其天线错位。虽然链路可能仍在运行，但它肯定无法提供之前的容量。此自动化示例将在您链路的容量带宽发生意外变化时通知您。

当您的 NanoStation 报告的下载或上传容量显著低于其预期性能水平时，此自动化将被触发。

```yaml
automation:
  alias: 'UISP NanoStation Link Capacity Warning'
  triggers:
  - trigger: numeric_state
    entity_id:
      - sensor.nanostation_5ac_access_point_download_capacity
      - sensor.nanostation_5ac_access_point_upload_capacity
    for:
      hours: 0
      minutes: 5
      seconds: 0
    above: 360000
  conditions: []
  actions:
    - action: notify.send_message
      metadata: {}
      data:
        message: "Point-to-Point capacity loss, please check your wireless links"
      target:
        entity_id: notify.notifier
```

上面的示例目前针对的是 450 Mbit/s 的 25% 劣化。如果您想以动态方式考虑实际容量，我们建议研究 [Statistics](/home-assistant/integrations/statistics/) 集成。

## 故障排除

### 访问本地设备

如果您需要直接配置设备，可以通过以下方式找到您设备的链接：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择您的集成和设备。
2. 在设备条目上，选择为配置 URL 提供的链接（通常位于 {% icon "mdi:dots-vertical" %} 图标旁边）。
3. 按照设备网页界面上的说明操作，或查阅 [airOS 8 手册 (PDF)](https://dl.ubnt.com/guides/airOS/airOS_UG_V80.pdf)。

### 调整更新间隔

[默认间隔](#data-updates)被认为是最佳实践。更新过于频繁可能会给您的桥接设备带来相当大的负载，导致意外结果或数据缺失。

{% include common-tasks/define_custom_polling.md %}

### 诊断数据

如果您需要创建 issue 来报告错误，或者想要检查诊断数据，请使用以下方法检索诊断信息：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择您的集成和设备。
2. 在集成条目上，选择 {% icon "mdi:dots-vertical" %}。
   - 然后，选择 **Download diagnostics**（下载诊断数据），将会下载一个 JSON 文件。
3. 您可以检查下载的文件，或者在需要时将其上传到您的 issue 报告中。

## 移除集成

此集成遵循标准的集成移除流程。在 Home Assistant 或运行 airOS 的设备上无需任何额外步骤。

{% include integrations/remove_device_service.md %}
