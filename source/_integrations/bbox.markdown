---
description: 将 Bouygues Bbox 路由器集成到 Home Assistant 的说明。
ha_release: 0.31
ha_domain: bbox
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Bbox** {% term integration %} 使用法国互联网服务提供商 Bouygues Telecom 的 [Bbox 调制解调路由器](https://www.bouyguestelecom.fr/offres-internet/bbox-fit)。传感器主要是带宽测量。

Home Assistant 目前支持以下设备类型：

- [存在检测](#presence-detection)
- [传感器](#sensor)

{% note %}
由于第三方限制，只有当 Home Assistant 和 Bbox 位于同一局域网时，传感器才可用。你可以使用网页浏览器访问 192.168.1.254 来检查这一点。
{% endnote %}

## 存在检测

`bbox` {% term integration %} 通过查看连接到 [Bouygues](https://www.bouyguestelecom.fr/) 提供的 [Bbox](https://www.bouyguestelecom.fr/offres-internet/bbox-fit) 路由器的设备来提供存在检测。Bouygues 是法国主要的互联网服务提供商之一。

Bbox 是不同硬件路由器的通用名称。该 {% term integration %} 已使用以下设备进行测试：

- Sagem F@st 5330b

### 配置

要在你的安装中使用 Bbox 路由器，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: bbox
```

{% configuration %}
host:
  description: 你的 Bbox 设备的 IP 地址。
  required: false
  type: string
  default: 192.168.1.254
{% endconfiguration %}

{% important %}
目前由于第三方限制，Bbox 必须与 Home Assistant 安装位于同一本地网络。
{% endimportant %}

请参阅[设备跟踪器集成页面](/home-assistant/integrations/device_tracker/)，了解如何配置要跟踪的人员。

## 传感器

要将 Bbox 传感器添加到你的安装中，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: bbox
    monitored_variables:
      - down_max_bandwidth
      - up_max_bandwidth
      - current_down_bandwidth
      - current_up_bandwidth
      - uptime
      - number_of_reboots
```

{% configuration %}
name:
  description: 在前端中显示的名称。
  required: false
  default: Bbox
  type: string
monitored_variables:
  description: 在前端中显示的传感器。
  required: true
  type: list
  keys:
    down_max_bandwidth:
      description: 可用于下载的最大带宽。
    up_max_bandwidth:
      description: 可用于上传的最大带宽。
    current_down_bandwidth:
      description: 当前用于下载的带宽的即时测量值。
    current_up_bandwidth:
      description: 当前用于上传的带宽的即时测量值。
    uptime:
      description: 自上次启动以来的运行时间。
    number_of_reboots:
      description: 自路由器初始配置以来的重启次数。
{% endconfiguration %}
