---
description: 如何将 Innovation in Motion Slide 窗帘集成到 Home Assistant 的说明。
ha_release: 2025.1
ha_domain: slide_local
---

**Slide Local** {% term integration %} 集成允许您通过本地 API 将 [Slide](https://slide.store/) 设备集成到 Home Assistant 中。

## 支持的设备

该集成应适用于所有 Slide 窗帘（API 版本 1 和 2）。

## 前提条件

在使用该集成之前，您必须确保 Slide 已配置为使用本地 API。默认情况下，Slide 连接到云端 API，但也可以使用本地 API（两者只能有一个处于活动状态）。要在云端 API 和本地 API 之间切换，请执行以下操作：

    按两次重置按钮

LED 快速闪烁 5 次：云端 API 已禁用，本地 API 已启用
LED 缓慢闪烁 2 次：本地 API 已禁用，云端 API 已启用

![screenshot slide bottom](/home-assistant/images/integrations/slide_local/slide-bottom.png)

{% include integrations/config_flow.md %}

要设置该集成，您需要以下信息：

{% configuration_basic %}
hostname:
  description: Slide 设备的主机名或 IP 地址。
password:
  description: 您的 Slide 设备码（位于 Slide 内部或包装盒中，8 个字符）。仅 API 1 需要填写，使用 API 2 时此处可随意填写。
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Invert position:
  description: 如果您的窗帘使用反转的位置来表示打开和关闭，请勾选此框。
{% endconfiguration_basic %}

## 支持的功能

### 窗帘（cover）

您的 Slide 设备将显示为窗帘（cover）。

### 按钮

您可以通过按下校准按钮来启动 Slide 的校准流程。

### 开关

您可以使用 TouchGo 开关来启用/禁用 Touch&Go 功能（通过短促拉动窗帘来打开/关闭窗帘）。

## 数据更新

该集成每 15 秒从设备获取一次数据。

## 已知限制

该集成仅支持通过本地 API 连接 Slide 设备。云端 API 已不再可用。


## 移除集成

按照以下步骤可以移除该集成：

{% include integrations/remove_device_service.md %}
