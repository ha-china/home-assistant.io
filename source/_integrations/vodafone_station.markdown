---
description: 将 Vodafone Station 路由器集成到 Home Assistant 的说明。
ha_release: 2023.9
ha_domain: vodafone_station
---

**Vodafone Station** {% term integration %} 集成允许你控制基于 [Vodafone Station](https://www.vodafone.it/privati/area-supporto/assistenza-dispositivi/vodafone-station.html) 的路由器。

该集成提供有关你的互联网连接和已连接设备的信息。

## 支持的设备

该集成支持以下品牌的产品：Sercomm、Technicolor、UltraHub。

### 已测试的型号

此 {% term integration %} 集成已在以下型号上测试：

Homeware（定制 OpenWrt）：

- Vodafone Ultra Hub Pro II (DGM4980VDF) - 英国
- Vodafone Vox30 WiFi Hub (THG3000) - 英国

Sercomm：

- Vodafone Power Station (SHG3000) - 意大利
- Vodafone Power Station WiFi 6 (SHG3060) - 意大利
- Vodafone WiFi 6 Station (RHG3006) - 意大利
- Vodafone Gigabox (SHG3000) - 爱尔兰（由 [Vodafone Ireland](https://deviceguides.vodafone.ie/vodafone/gigabox-windows-10/) 提供）
- Vodafone H300S - 希腊

Technicolor：

- Vodafone Power Station (THG3000) - 德国
- Vodafone WiFi 6 Station (CGA6444VF) - 德国

UltraHub：

- Vodafone Ultra Hub 7 Fibre - FG4278VF

{% include integrations/config_flow.md %}

{% configuration_basic %}
  host:
    description: Vodafone Station 路由器的 IP 地址。
  username:
    description: Vodafone Station 路由器的用户名。
  password:
    description: Vodafone Station 路由器的密码。
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
  consider home:
    description: 在将已断开连接的设备视为“不在家”之前需要经过的秒数。
{% endconfiguration_basic %}

## 支持的功能

Home Assistant 中支持以下平台类型：

- **按钮（Button）** - 重启路由器、DSL/光纤/上网卡连接。
- **设备追踪器（Device tracker）** - 通过查看已连接的设备进行在场检测。
- **图像（Image）** - 为访客 Wi-Fi 生成二维码。
- **传感器（Sensor）** - 外部 IP 地址、运行时间、固件、资源和网络监控。
- **开关（Switch）** - 启用/禁用主 Wi-Fi 和访客 Wi-Fi。

## 示例

### 自动化：每晚重新连接 / 获取新 IP

```yaml
automation:
- alias: "Reconnect Vodafone Station (Fiber)"
  triggers:
    - trigger: time
      at: "05:00:00"
  actions:
    - action: button.press
      target:
        entity_id: button.vodafone_station_xxxx_reconnect_fiber
```

### 自动化：通知已连接设备不在家

```yaml
automation:
- alias: "Apple TV disconnect"
  triggers:
    - trigger: state
      entity_id: device_tracker.appletv
      to: "not_home"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "TV lost network connection"
```

### 自动化：通知路由器 CPU 使用率过高

```yaml
automation:
- alias: "Vodafone Station CPU high cpu usage"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.vodafone_station_xxxx_cpu_usage
      above: 80
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Router CPU above 80%."
```

## 数据更新

此集成默认每 30 秒从设备{% term polling "polling 轮询" %}一次数据。

## 其他信息

### 设备追踪器

**注意**：如果你不想自动追踪新检测到的设备，请禁用 {% term integration %} 集成系统选项 `Enable new added entities`。

## 故障排除

### 无法设置设备

#### 症状：“User already logged-in”

在尝试设置集成时，表单显示消息“User already logged-in”。

##### 描述

这意味着已经存在一个登录到 Vodafone Station 路由器的会话。

##### 解决方法

要解决此问题，请从所有活动会话中注销，或者，如果会话被突然关闭，请等待路由器超时（通常为 60 秒）。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
