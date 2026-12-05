---
description: 如何使用 Pencom Designs 8 通道继电器板。
ha_release: 0.85
ha_domain: pencom
related:
  - docs: /docs/configuration/
    title: 配置文件
---

[Pencom Design](https://www.pencomdesign.com/) 是一家为商业和工业应用生产计算机控制的继电器、I/O 和定制电路板的制造商。此与 [Pencom 继电器控制板](https://www.pencomdesign.com/relay-boards) 的接口设计为通过以太网转串口适配器（NPort）工作。每个开关（继电器）都可以被打开/关闭，并且可以读取继电器的状态。

## 配置

Pencom 继电器可以菊花链方式连接，最多支持 8 块板。要在你的安装中启用 Pencom，请将其添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

``` yaml
# Example configuration.yaml entry
switch:
  - platform: pencom
    host: host.domain.com
    port: 4001
    boards: 2
    relays:
      - name: "Irrigation"
        addr: 0
      - name: "Upper Entry Door"
        addr: 1
      - name: "Fountain"
        addr: 0
        board: 2
```

{% configuration %}
host:
  description: 以太网转串口适配器的 IP 地址。假定该适配器已预先配置好。
  required: true
  type: string
port:
  description: 以太网转串口适配器的端口。
  required: true
  type: integer
boards:
  description: 以菊花链方式连接的板数（默认为 1）。
  required: false
  type: integer
relays:
  description: 继电器列表。
  required: true
  type: list
  keys:
    name:
      description: 开关（组件）的名称。
      required: true
      type: string
    addr:
      description: 板上的继电器，从 0 开始。
      required: true
      type: integer
    board:
      description: 板编号（默认为 1）。
      required: false
      type: integer
{% endconfiguration %}
