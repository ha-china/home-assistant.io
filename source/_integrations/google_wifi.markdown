---
description: 监控 Google Wifi 或 OnHub 路由器的网络状态和固件。
ha_release: '0.50'
ha_domain: google_wifi
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Google Wifi** {% term integration %} 集成可让您监控 [Google Wifi 或 OnHub 路由器](https://support.google.com/googlenest/)的状态。它会为路由器的连接状态、IP 地址、固件版本和重启信息创建传感器。

## 支持的设备

- Google Wifi 路由器。
- Google OnHub 路由器。

## 配置

要启用此 {% term integration %} 集成，请在您的 {% term "configuration.yaml" %} 文件中添加以下行：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: google_wifi
```

{% include integrations/restart_ha_after_config_inclusion.md %}

{% configuration %}
host:
  description: Google Wifi 或 OnHub 路由器的 IP 地址。
  required: false
  default: 192.168.86.1
  type: string
name:
  description: 用于 Google Wifi 传感器名称的前缀。
  required: false
  default: google_wifi
  type: string
monitored_conditions:
  description: 要创建的传感器。默认情况下，会创建所有可用的传感器。
  required: false
  type: list
  keys:
    current_version:
      description: 路由器当前安装的固件版本。
    new_version:
      description: 可用的最新固件版本。当路由器已是最新版本时，报告 `Latest`。
    last_restart:
      description: 路由器上次重启的日期和时间。
    local_ip:
      description: 路由器 WAN 连接所报告的 IP 地址。
    status:
      description: 路由器是在线还是离线。
{% endconfiguration %}

## 支持的功能

### 传感器

传感器名称以 `name` 的值（默认为 `google_wifi`）开头，后跟监测条件：

- **google_wifi_current_version**：路由器上安装的固件版本。
- **google_wifi_new_version**：可用的最新固件版本。当路由器已是最新版本时，报告 **Latest**。
- **google_wifi_last_restart**：路由器上次重启的日期和时间。
- **google_wifi_local_ip**：路由器 WAN 连接的 IP 地址。
- **google_wifi_status**：路由器是**在线**还是**离线**。

## 数据更新

该集成每 30 秒轮询一次路由器。

## 已知限制

该集成仅提供状态传感器。它不提供更改路由器设置的控制功能。
