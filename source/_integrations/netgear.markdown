---
description: 将 NETGEAR 路由器集成到 Home Assistant 的说明。
ha_release: pre 0.7
ha_domain: netgear
---

此{% term integration %}允许您通过查看连接到 [NETGEAR](https://www.netgear.com/) 设备的设备来检测是否在家，并控制该 NETGEAR 设备。
路由器和接入点都可以与此集成一起使用。某些接入点不会被自动发现，需要手动设置。
只有设置为路由器模式的 NETGEAR 设备才会跟踪所连接的设备，否则，同样报告这些设备的接入点会导致出现重复的实体。

{% include integrations/config_flow.md %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Consider_home:
  description: "consider home 时间是指在某设备不再被检测到后，等待多少秒才将其标记为不在家。此参数对于家中有 Apple iOS 设备的用户最为有用，因为这些设备在仍处于家中时会进入睡眠模式以节省电池电量。iPhone 偶尔会从网络中掉线然后重新出现。此选项有助于防止在检测是否在家时出现误报。"
{% endconfiguration_basic %}

## 路由器实体

NETGEAR 路由器将具有以下实体。

请注意，并非所有路由器都支持所有功能。如果路由器不支持某项功能，即使该实体已被禁用，对应的实体也会显示不可用状态。

您可能还会在日志中看到以下错误 `404 service '...', method '...' not found`，为避免这些错误，请保持不支持的功能的实体处于禁用状态。

所有可能不受支持的实体默认均为[禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

### 重启按钮

用于重启路由器的按钮实体。

### 更新实体

用于查看当前和最新固件版本，并安装路由器最新固件的更新实体。

### 流量统计数据

通过路由器下载/上传数据的总量和平均量可以按天/周/月进行跟踪。
为了让这些实体显示数据（而不是 0），需要在路由器设置中启用“流量统计”（Traffic Meter）。
启用 `Traffic Meter` 开关实体并将其打开。

### 路由器功能开关

以下路由器功能可以打开/关闭，并且可以读取其状态：

- 访问控制（Access Control）
- 流量统计（Traffic Meter）
- 家长控制（Parental Control）
- 服务质量（Quality of Service）
- 2.4G 访客 WiFi
- 5G 访客 WiFi
- Smart Connect

### 测速数据

通过每 2 小时执行一次测速，可以跟踪“平均 Ping”、“下行带宽”和“上行带宽”。
如果启用了这些传感器实体，它们在集成加载时会首先显示之前的结果。第一次新的测速会在集成加载 2 小时后进行。
测速间隔选择为 2 小时，是为了不给网络带来不必要的负载并减少数据使用量。
当三个传感器中的一个或多个被启用时，就会执行测速。请注意，根据您的互联网连接速度，这可能会导致较高的数据使用量，在使用按流量计费/受限网络时可能需要留意这一点。

### 以太网链路状态

以太网链路状态传感器指示路由器当前是否能够连接到互联网。

### 使用率传感器

以路由器可用资源的百分比显示的 CPU 和内存使用率传感器。

## 已连接设备的实体

对于连接到 NETGEAR 路由器的每台设备，将提供以下实体：

### 设备跟踪器

显示该设备当前是否连接到路由器（在家/Home）或未连接（离开/Away）。

### 允许接入网络

允许您在网络中允许或阻止某台设备的开关。
要使此实体真正阻止该设备，需要在路由器设置中打开“访问控制”（Access Control）。
启用 `Access Control` 开关实体并将其打开。

### 信号强度

显示该设备的 WiFi 信号强度。

### 链路速率

显示该设备当前的链路速率，表示当前连接下的最大可能数据速度。

### 链路类型

显示当前的链路类型：有线、2.4GHz 或 5GHz。

## 故障排除

- 如果在尝试设置 NETGEAR 集成时出现“连接或登录错误”，请尝试使用路由器的 IP 地址（通常为“192.168.1.1”）作为主机，而不是默认的“routerlogin.net”。
