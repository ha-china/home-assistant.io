---
description: 如何将 Guardian 集成到 Home Assistant 的说明。
ha_release: '0.111'
ha_domain: guardian
---

**Elexa Guardian** {% term integration %} 集成将 [Elexa Guardian 水阀控制器](https://getguardian.com) 接入 Home Assistant。

目前 Home Assistant 支持以下设备类型：

- **二进制传感器（binary sensor）**：报告板载漏水检测器和接入点的状态
- **按钮（button）**：添加各种配置控制
- **传感器（sensor）**：报告设备检测到的温度和运行时间
- **开关（switch）**：允许您启用和禁用板载接入点
- **阀门（valve）**：允许您打开和关闭阀门

{% include integrations/config_flow.md %}

{% include integrations/actions.md %}

{% note %}
并非所有 Guardian 阀门控制器固件都支持所有动作（action）。
在提交与动作无法正常工作相关的错误报告之前，请确保已将阀门控制器升级到最新固件。
{% endnote %}

## 配对传感器说明

当配对传感器首次添加到阀门控制器时，它的多个属性（如 `battery` 和 `temperature`）可能会返回不准确或无意义的值。这是因为传感器从未向阀门控制器发送过数据，可以通过移动传感器（使其发出蜂鸣声，表示数据已发送到阀门控制器）来解决。
