---
description: 关于如何使用 envisalink evl3/evl4 板将 DSC/Honeywell 报警面板与 Home Assistant 集成的说明。
ha_release: 0.23
ha_domain: envisalink
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Envisalink** {% term integration %} 集成让拥有 DSC 或 Honeywell 报警面板的 Home Assistant 用户能够利用其报警系统及其传感器，为 Home Assistant 提供关于家庭的丰富信息。Home Assistant 与报警面板之间的连接通过 Eyez On 生产的一款名为 Envisalink 的设备实现。Envisalink evl3 和 evl4 板为报警面板提供 TCP/IP 接口，模拟报警键盘。该板还暴露了基于原始 TCP/IP 的 API，本集成正是基于此构建的。目前，Envisalink 版本 4 是最新型号。本集成同时支持 evl3 和 evl4。

请访问 [eyezon 网站](https://www.eyezon.com/) 了解有关 evl3 和 evl4 板的更多信息。

目前 Home Assistant 支持以下设备类型：

- 二进制传感器：报告地理区域区域（zone）状态（查看 [type/class](/home-assistant/integrations/binary_sensor/#device-class) 列表，了解您的地理区域区域可能的可视化效果。）
- 传感器：模拟连接到报警面板的字母数字键盘
- 报警控制面板：报告分区状态，并可用于布防/撤防系统

这是一个完全基于事件的集成。Envisalink 设备发送的任何事件都会立即反映在 Home Assistant 中。

从 0.29 版本开始，支持 alarm_trigger 服务。可以直接从 Home Assistant 触发基于 envisalink 的报警。例如，现在可以通过 Home Assistant 自动化将较新的 Z-Wave/Zigbee 传感器集成到传统报警系统中。

{% term "`configuration.yaml`" %} 文件中必须存在 `envisalink` 部分，并根据需要包含以下选项。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
envisalink:
  host: <envisalink IP address or hostname>
  panel_type: HONEYWELL or DSC
  user_name: YOUR_USERNAME
  password: YOUR_PASSWORD
  code: "1234"
  port: 4025
  evl_version: 3
  keepalive_interval: 60
  zonedump_interval: 30
  timeout: 10
  panic_type: Police
  zones:
    1:
      name: "Back Door"
      type: "opening"
    2:
      name: "First Floor Motion"
      type: "motion"
  partitions:
    1:
      name: "Home Alarm"
```

{% configuration %}
host:
  description: Envisalink 设备在家庭网络中的 IP 地址或主机名（host.fqdn.tld）。
  required: true
  type: string
panel_type:
  description: "`HONEYWELL` 或 `DSC`，取决于您拥有的报警系统。"
  required: true
  type: string
user_name:
  description: 连接设备时用于身份验证的用户名。这必须是直接连接设备的用户名，而不是您的 EyezOn 账户的用户名。在 Honeywell 报警面板上，用户名/密码相同。
  required: true
  type: string
password:
  description: 连接设备时用于身份验证的密码。这必须是直接连接设备的密码，而不是您的 EyezOn 账户的密码。EVL3 最多只支持 6 个字符。
  required: true
  type: string
code:
  description: 您的报警面板的密码，用于在布防/撤防期间验证用户输入。如果不提供此值，集成将在运行时提示用户输入密码。
  required: false
  type: string
port:
  description: 要连接的网络端口。
  required: false
  default: 4025
  type: integer
evl_version:
  description: evl3 为 3，evl4 为 4。
  required: false
  default: 3
  type: integer
keepalive_interval:
  description: 这是发送到您的 Envisalink 板的周期性心跳信号（以秒为单位），以防止其重启。DSC 和 Honeywell 系统都需要此项。
  required: false
  default: 60
  type: integer
zonedump_interval:
  description: 这是 Envisalink 输出所有地理区域区域状态的间隔（以秒为单位）。Honeywell 系统需要此项，因为它们无法正确发送地理区域区域关闭事件。DSC 板在技术上不需要此项。
  required: false
  default: 30
  type: integer
timeout:
  description: 与 envisalink 通信时的网络连接超时。如果在此时间（以秒为单位）内未建立连接，集成将停止尝试连接。
  required: false
  default: 10
  type: integer
panic_type:
  description: "DSC 和 Honeywell 板都支持紧急报警（panic alarm）。当在 Home Assistant 中调用 alarm_trigger 动作时会使用此项。它决定触发哪种类型的紧急报警。有效值为：Police、Fire、Ambulance。"
  required: false
  default: Police
  type: string
zones:
  description: "Envisalink 板无法告诉我们哪些地理区域区域实际在使用中，因此每个地理区域区域都必须在 Home Assistant 中配置。地理区域区域编号对应于您报警系统上配置的地理区域区域编号，必须在 1 到 64 的范围内。对于每个地理区域区域，至少必须提供名称。有关地理区域区域可视化表示的更多信息，请查看[二进制传感器](/home-assistant/integrations/binary_sensor/#device-class)文档。*注意：如果未指定任何地理区域区域，Home Assistant 将不会加载任何 binary_sensor 集成。*"
  required: false
  type: integer
  keys:
    name:
      description: 地理区域区域名称
      required: true
      type: string
    type:
      description: 地理区域区域类型
      required: false
      default: opening
      type: string
partitions:
  description: 同样，Envisalink 板不会告诉我们哪些在使用、哪些不在使用，因此每个分区都必须配置分区名称。如果未指定分区参数，则不会加载任何 alarm_panel 或传感器集成。
  required: false
  type: integer
  keys:
    name:
      description: 分区名称
      required: true
      type: string
{% endconfiguration %}

{% include integrations/actions.md %}

Envisalink 报警控制面板实体还支持标准的[报警控制面板动作](/home-assistant/integrations/alarm_control_panel/)，例如布防、撤防和触发报警。例如，您可以使用报警触发动作，通过 Home Assistant 自动化将较新的 Z-Wave 或 Zigbee 传感器集成到传统报警系统中。

## 属性

地理区域区域状态二进制传感器具有表示每个地理区域区域附加信息的额外属性。

| 名称                | 描述                                                          |
| ------------------- | -------------------------------------------------------------------- |
| `last_tripped_time` | 此地理区域区域上次被触发的时间。                                     |
| `zone`              | 地理区域区域编号。可与 `alarm_keypress` 动作结合使用
以发出与此地理区域区域相关的命令。
