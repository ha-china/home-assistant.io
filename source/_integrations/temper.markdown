---
description: 将 TEMPer 传感器集成到 Home Assistant 的说明。
ha_release: pre 0.7
ha_domain: temper
related:
  - docs: /docs/configuration/
    title: 配置文件
---

这个 **TEMPer** {% term integration %} 允许您从 TEMPer 设备获取当前温度。

## 配置

要在您的安装中使用 TEMPer {% term integration %}，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: temper
```

{% configuration %}
offset:
  description: 用于修正报告值的偏移量。
  required: false
  type: integer
  default: o
scale:
  description: 传感器的比例系数。
  required: false
  type: integer
  default: 1
name:
  description: 显示此传感器时使用的名称。
  required: false
  type: string
  default: Unnamed Device
{% endconfiguration %}

由于其中一些传感器显示的温度持续偏高，可以使用 scale 和 offset 的值来微调您的传感器。
计算遵循公式 `scale * sensor value + offset`。

默认情况下，TEMPer 传感器只能以 root 身份访问。要在您的系统上修复 USB 权限，请创建文件 `/etc/udev/rules.d/99-tempsensor.rules` 并将以下行添加到其中：

```text
SUBSYSTEMS=="usb", ACTION=="add", ATTRS{idVendor}=="0c45", ATTRS{idProduct}=="7401", MODE="666"
```

之后重新插拔设备并重启 Home Assistant。
