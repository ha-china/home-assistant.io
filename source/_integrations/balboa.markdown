---
description: 如何在 Home Assistant 中集成 Balboa Spa WiFi 的说明。
ha_release: 2021.12
ha_domain: balboa
---

**Balboa Spa Client** {% term integration %} 集成让 [Balboa](https://www.balboawatergroup.com/) Spa WiFi 模块可以在 Home Assistant 中使用。

目前 Home Assistant 支持以下设备类型：

- 二进制传感器（过滤循环和循环泵）
- Climate（温控）
- 事件（最近一次已知故障，如有）
- 风扇（泵/喷嘴）
- 灯
- 选择（低温/高温范围）
- 开关（启用/禁用过滤循环 2）
- 时间（设置过滤循环开始/结束时间）

## 兼容硬件

Balboa Spa Client 集成支持对配备 Balboa BP 系统和 bwa™ Wi-Fi 模块（50350）的热水浴缸进行本地控制。

Balboa Spa Client 集成不兼容 Balboa ControlMySpa Gateway Ultra（59303）所使用的 ControlMySpa™ 云 API。

{% include integrations/config_flow.md %}

{% configuration_basic %}
host:
  description: "Balboa Spa WiFi 设备的主机名或 IP 地址，例如 `192.168.1.58`。"
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
sync_time:
  description: 每天将 Spa 的内部时钟与 Home Assistant 同步
{% endconfiguration_basic %}

## 已知限制

- WiFi 模块是直接连接到 Spa 的控制面板。由于 Spa 本身的限制，某些设置组合无法实现。
- 开启某些泵时，取决于 Spa 的配置，可能会导致其他泵也随之启动。
- Spa WiFi 模块需要先通过手机应用进行初始配置，以完成身份验证并在您的网络中获取 IP 地址。
- WiFi 模块会定期自动断开与 Home Assistant 的连接，然后自动重新连接。这种断开是硬件内置的行为。

## 调试集成

如果您在使用 Balboa 或该集成时遇到问题，可以在日志中添加调试输出。

```yaml
logger:
  default: info
  logs:
    pybalboa: debug
    homeassistant.components.balboa: debug
```
