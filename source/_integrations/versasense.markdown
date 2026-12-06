---
description: 集成您的 VersaSense MicroPnP 设备。
date: 2019-11-19 14:00
ha_release: 0.103
ha_domain: versasense
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**VersaSense** {% term integration %} 支持 VersaSense Edge Gateway。该网关可以控制网状网络中的集线器及其外设（传感器和执行器）。

## 配置

要在您的安装中启用 VersaSense，请将其添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
versasense:
  host: GATEWAY_URI
```

{% configuration %}
host:
  description: "VersaSense 网关的 IP 地址或主机名。包括 *协议* 和 *端口*，例如 `https://gateway.versasense.com:8889`"
  required: true
  type: string
{% endconfiguration %}

## 支持的硬件

所有软件版本 >= 1.0.2.10 的 VersaSense 网关

该{% term integration %}已使用以下外设和设备进行测试：

- S03 S04：温度和湿度传感器
- S06：气压传感器
- S10：光照传感器
- S17：物体检测传感器
- S19：蜂鸣器执行器
- Pxx：SmartMesh IP 集线器
- M01：SmartMesh Edge Gateway
