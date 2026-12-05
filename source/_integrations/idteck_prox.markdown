---
description: 如何使用 IDTECK 感应式读卡器。
ha_release: 0.85
ha_domain: idteck_prox
---

[IDTECK](https://www.idteck.com/) 生产用于控制访问和识别用户的 ID 系统。此集成适用于[感应式读卡器](https://www.idteck.com/en/products/rfid-reader-__-card-%26-tag-__idteck-credential-format-(idc))（RFID 读卡器）。该设备通过串口转以太网转换器（NPort）连接到 Home Assistant。

每当输入卡片或密钥序列时，就会触发 `idteck_prox_keycard` 事件。该事件包含 'card'（卡片/密钥序列）和读卡器的 'name'（名称）。将 'card' 与已知的卡号进行比对，可以作为门禁控制系统的基础，或作为签到/签退系统的一部分。

## 配置

``` yaml
# Example configuration.yaml entry
idteck_prox:
  - host: host1.domain.com
    port: 4001
    name: "Lower Door"
  - host: host2.domain.com
    port: 4001
    name: "Upper Door"
```

{% configuration %}
host:
  description: 连接到感应式读卡器的串口转以太网适配器的主机名或 IP 地址。假定该适配器已预先配置好。
  required: true
  type: string
port:
  description: 串口转以太网适配器的端口
  required: true
  type: integer
name:
  description: 感应式读卡器的名称
  required: true
  type: string
{% endconfiguration %}
