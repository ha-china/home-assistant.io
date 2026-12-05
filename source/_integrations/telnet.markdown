---
description: 将 telnet 开关集成到 Home Assistant 的说明。
ha_release: 0.54
ha_domain: telnet
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Telnet** {% term integration %} 允许您使用 telnet 命令控制设备。

要启用此 {% term integration %}，请将以下行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
switch:
  - platform: telnet
    switches:
      projector:
        resource: THE_IP_ADDRESS
        port: 4002
        command_on: "PWR ON"
        command_off: "PWR OFF"
        command_state: "PWR?"
        value_template: '{{ value == "PWR=01" }}'
        timeout: 0.9
```

{% configuration %}
switches:
  description: 包含所有开关的数组。
  required: true
  type: list
  keys:
    identifier:
      description: 开关的 slug 名称。可以有多个条目。
      required: true
      type: list
      keys:
        resource:
          description: 设备的主机名或 IP 地址。
          required: true
          type: string
        port:
          description: 要连接的端口。
          required: false
          default: 23
          type: integer
        command_on:
          description: 打开设备的命令。
          required: true
          type: string
        command_off:
          description: 关闭设备的命令。
          required: true
          type: string
        command_state:
          description: 用于确定开关状态的命令。如果未定义，开关将假定状态更改成功。
          required: false
          type: string
        value_template:
          description: 求值为 `true` 的模板表示开关处于开启状态。
          required: false
          type: template
        name:
          description: 用于在前端显示开关的名称。
          required: false
          type: string
        timeout:
          description: 发送 telnet 命令后等待回复的时长。
          required: false
          default: 0.2
          type: float
{% endconfiguration %}
