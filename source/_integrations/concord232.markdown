---
description: 将 Interlogix/GE Concord4 集成到 Home Assistant 的说明。
ha_release: 0.31
ha_domain: concord232
---

**Concord232** {% term integration %} 提供与支持 RS-232 自动化控制面板接口模块（或内置该模块）的 GE、Interlogix（及其他品牌）报警面板的集成。支持的面板包括 Concord 4。

要使用此平台，您需要安装外部的 concord232 客户端和服务器。服务器必须运行在连接到自动化模块串行端口的设备上。客户端必须安装在运行 Home Assistant 的机器上。这两者通常是同一台机器，但并非必须如此。有关设置和测试客户端与服务器的更多详细信息，请参阅 [GitHub 上的 concord232 项目](https://github.com/JasonCarter80/concord232)。

目前 Home Assistant 支持以下设备类型：

- [报警](#alarm-control-panel)
- [二进制传感器](#binary-sensor)

## 报警控制面板

要启用报警控制面板平台，请将以下行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
alarm_control_panel:
  - platform: concord232
```

{% configuration %}
host:
  description: concord232 服务器进程运行所在的主机。
  required: false
  type: string
  default: localhost
port:
  description: 报警面板监听的端口。
  required: false
  type: integer
  default: 5007
code:
  description: 如果定义，则指定在前端启用或禁用报警所需的密码。
  required: false
  type: string
mode:
  description: audible/silent，如果定义，则指定在 Home 模式布防时报警面板应发出声音还是保持静音。
  required: false
  type: string
  default: audible
{% endconfiguration %}

## 二进制传感器

要启用二进制传感器平台，请将以下行添加到您的 {% term "`configuration.yaml`" %} 中：

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: concord232
```

{% configuration %}
host:
  description: concord232 服务器进程运行所在的主机。
  required: false
  type: string
  default: localhost
port:
  description: 报警面板监听的端口。
  required: false
  type: integer
  default: 5007
{% endconfiguration %}
