---
description: 通过 eQ-3 MAX! Cube 将 eQ-3 MAX! 组件与 Home Assistant 集成的说明。
ha_release: '0.40'
ha_domain: maxcube
related:
  - docs: /docs/configuration/
    title: 配置文件
---

Home Assistant 的 **eQ-3 MAX!** {% term integration %}（集成）允许您通过 eQ-3 MAX! Cube 连接 eQ-3 MAX! 组件。这些组件通过 TCP 连接到 eQ-3 MAX! Cube，并自动将所有支持的集成在 Home Assistant 中可用。每个设备的名称由 MAX! 房间名称和设备名称拼接而成。

目前 Home Assistant 支持以下设备类型：

- 二进制传感器
- 温控器

限制：

- 无法配置每周计划。
- 实现基于逆向工程的 [MAX! 协议](https://github.com/Bouni/max-cube-protocol)。

支持的设备：

- MAX! 暖气片恒温器（已测试）
- MAX! 暖气片恒温器+
- MAX! 门窗传感器（已测试）
- MAX! 墙面恒温器（已测试）

### 单个网关

{% term "`configuration.yaml`" %} 文件中必须包含 `maxcube` 部分，并根据需要包含以下选项：
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
maxcube:
  gateways:
    - host: 192.168.0.20
```

### 多个网关

```yaml
# Example configuration.yaml entry
maxcube:
  gateways:
    - host: 192.168.0.20
      port: 62910
    - host: 192.168.0.21
      port: 62910
```

{% configuration %}
  host:
    description: 要使用的 eQ-3 MAX! Cube 的 IP 地址。
    required: true
    type: string
  port:
    description: UDP 端口号。
    required: false
    type: integer
    default: 62910
  scan_interval:
    description: 更新间隔（秒）
    required: false
    type: integer
    default: 300
{% endconfiguration %}

### 连接或设置问题

由于 eQ-3 MAX! Cube 的连接数限制，如果其他应用程序仍处于连接状态，Home Assistant 将无法连接到网关。这可能导致超时错误，例如 _Error: timed out You will need to restart Home Assistant after fixing._ 和 _The following integrations and platforms could not be set up: maxcube Please check your configuration._

为避免这些问题，请确保关闭所有其他连接到网关的应用程序，例如手机应用或 MAX! 桌面应用（在 Windows 电脑上，请从状态栏关闭，因为关闭浏览器窗口后它仍在后台运行）。
