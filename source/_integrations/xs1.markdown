---
description: 如何在 Home Assistant 中集成 XS1 网关的说明。
ha_release: 0.88
ha_domain: xs1
related:
  - docs: /docs/configuration/
    title: 配置文件
---

适用于 Home Assistant 的 [EZcontrol XS1](http://www.ezcontrol.de/content/view/36/28/) {% term integration %}（集成）允许您观察和控制 XS1 网关上配置的设备。有关使用此网关的更多信息，请参阅官方文档 [Bedienungsanleitung v3.0.0.0](http://www.ezcontrol.de/support/downloads/XS1/xs1manual/Bedienungsanleitung_EZcontrol_XS1_3.0.0.0-2.pdf)。

## 配置

在 {% term "`configuration.yaml`" %} 文件中添加以下条目。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
xs1:
  host: "192.168.2.100"
```

该 {% term integration %}（集成）只会在**初始化时**自动检测 XS1 网关的配置，目前即 Home Assistant 启动时。如果您更改了 XS1 的配置，（目前）必须重启 Home Assistant 才能看到效果。

{% configuration %}
host:
  description: XS1 网关的主机地址。
  required: true
  type: string
port:
  description: 如果您的网关运行在某种代理之后，请指定自定义端口。
  required: false
  type: integer
  default: 80
ssl:
  description: 定义 API 请求是否应使用 `https`（只能通过您自己的代理实现）。
  required: false
  type: boolean
  default: false
username:
  description: 用于访问 XS1 web API 的用户名。
  required: false
  type: string
password:
  description: 用于访问 XS1 web API 的密码。
  required: false
  type: string
{% endconfiguration %}

## 支持的设备类型

{% note %}
此 {% term integration %}（集成）目前仅支持 XS1 网关所支持设备类型的一部分，不支持的类型将被直接忽略。
{% endnote %}

### 传感器

支持任何类型的传感器。

{% note %}
如果您使用气候设备，“当前温度”传感器将被执行器（actuator）自动使用（前提是命名正确）。要实现此功能，请参阅下方的执行器说明。
{% endnote %}

### 执行器

| 类型          | 支持情况 | 说明                                                                              |
| ------------- | --------- | --------------------------------------------------------------------------------- |
| `switch`      | 是        |                                                                                   |
| `dimmer`      | 部分支持  | 调光器目前被当作开关处理，因此不支持实际的调光功能 :(                              |
| `temperature` | 是        |                                                                                   |

### 气候执行器/传感器

Home Assistant 可以将温度传感器和气候执行器组合为单个设备。XS1 网关不支持此功能，但传感器和执行器可以分别配置。要让 Home Assistant 将它们注册到同一个气候设备中，只需在 XS1 网关配置中将**传感器**名称加上执行器名称作为前缀，例如：

- 执行器设备名称："Bedroom_Temp"
- 传感器设备名称："Bedroom_Temp_Sensor"

## 示例

在本节中，您可以找到一些关于如何使用此 {% term integration %}（集成）的实际示例。

### 完整配置

此示例展示了如何使用可选的配置选项。

```yaml
# Example configuration.yaml entry
xs1:
  host: "192.168.2.100"
  port: 80
  ssl: false
  username: myuser
  password: 123totallySecure
```
