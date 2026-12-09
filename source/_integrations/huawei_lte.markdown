---
description: 将华为 LTE 路由器和调制解调器设备与 Home Assistant 集成的说明。
ha_release: 0.79
ha_domain: huawei_lte
---

Home Assistant 的 **Huawei LTE** 路由器和调制解调器{% term integration %}允许您观察和控制 [Huawei LTE 设备](https://consumer.huawei.com/en/routers/)。

目前 Home Assistant 支持以下平台：

- 在线检测 - 用于已连接设备的设备跟踪器
- 通知 - 通过短信
- 传感器 - 设备、网络、信号、短信数量、流量和电池信息
- 开关 - 移动数据开/关、Wi-Fi 访客网络开/关
- 二元传感器 - 移动和 Wi-Fi 连接状态、短信存储是否已满
- 按钮 - 清除流量统计、重启
- 选择 - 首选网络模式

## 设置

可以通过前端启用该集成，详情见下文。
此外，如果 Home Assistant 中启用了 [SSDP 集成](/home-assistant/integrations/ssdp)，
支持并启用了 UPnP 的 Huawei LTE 设备会被自动发现，
并可在前端进行进一步的可选配置。

该集成在初始配置时需要使用路由器凭据进行身份验证，
但之后可以在有或没有身份验证的情况下运行。
经过身份验证的模式会启用所有可用的集成功能和实体，
但在集成处于活动状态时，可能会干扰从其他来源（如浏览器）访问设备
Web 界面，反之亦然。需要身份验证才能使用的功能的具体列表
因设备和固件版本而异。
该集成会尝试使用所有已配置的功能，如果它在未经过身份验证的模式下
检测到需要身份验证的功能，则会优雅地失败。

默认情况下，目标设备提供的实体中只有一部分被启用：

- WAN IP 地址传感器
- LTE 信号传感器 RSRQ、RSRP、RSSI 和 SINR
- 移动数据和 Wi-Fi 访客网络开关
- 移动连接二元传感器
- 设备跟踪器条目

其余的会被添加到实体注册表中，但[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

对不同类别信息的支持（即可用实体）因设备型号和固件版本而异。

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: 路由器 API 的基础 URL。通常类似于 `http://192.168.X.1`，其中 `X` 例如是 `1`、`8` 或 `100`。这是通过浏览器访问路由器 Web 界面时所示地址的开头部分。
Verify SSL certificate:
  description: 访问路由器时是否验证其 SSL 证书。仅当通过 HTTPS 访问路由器时适用。换句话说，即配置的 URL 以 `https://` 开头的情况。
Username:
  description: 用于访问路由器 API 的用户名。通常为 `admin`，或留空（如果可行，建议留空）。
Password:
  description: 用于访问路由器 API 的密码。
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Notification service name:
  description: 通知服务的名称。用于在配置了多个 Huawei LTE 设备的情况下区分不同的通知服务。此处输入的名称将加上 `notify.` 前缀。例如，指定 `huawei_lte` 将得到 `notify.huawei_lte` 作为完整的服务名称。
Notification recipients:
  description: 通知服务的默认收件人短信电话号码列表，以逗号分隔，在通知发送方未指定收件人时使用。可接受的格式可能因设备型号和订阅类型而异，但包含 `+` 前缀和国家代码、仅含数字的国际 [E.164](https://en.wikipedia.org/wiki/E.164) 格式是一个不错的首选。
Track wired network clients:
  description: 设备跟踪器实体除了跟踪无线客户端外，是否还跟踪连接到路由器有线以太网网络的客户端。
Unauthenticated mode:
  description: 是否以未经过身份验证的模式运行。有关经过身份验证和未经过身份验证模式之间的更多信息，请参见上文。
{% endconfiguration_basic %}

{% include integrations/actions.md %}

## 已测试的设备

该集成很可能可以与所有[在底层 huawei-lte-api 库中被报告可正常工作的设备](https://github.com/Salamek/huawei-lte-api#tested-on)配合使用。

在该列表中被标记为无法工作的设备则无法使用。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
