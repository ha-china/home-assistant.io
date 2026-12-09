---
description: 关于如何在 Home Assistant 中集成提供 SyncThru 的三星打印机的说明。
ha_release: 0.66
ha_domain: syncthru
---

**Samsung SyncThru Printer** {% term integration "integration 集成" %} 允许 Home Assistant 从本地三星打印机读取当前数据。

根据设备能力，如果支持，将创建以下独立的传感器：

- 打印机是否在线
- 打印机是否处于错误状态
- 黑色、青色、品红色和黄色碳粉余量
- 黑色、青色、品红色和黄色硒鼓状态
- 第一至第五进纸托盘状态
- 第一至第六出纸托盘状态

要使设备能够被自动发现，必须启用 SSPD / UPnP（在网络设置中）。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Web interface URL:
  description: "打印机网页界面的地址，例如 `http://192.168.1.10`。如果省略 `http://` 或 `https://`，集成将使用 `http://`。"
Name:
  description: "可选。打印机在 Home Assistant 中的名称。如果留空，集成将使用 `Samsung` 加上打印机型号。"
{% endconfiguration_basic %}

## 数据更新

该集成每 30 秒{% term polling "polling 轮询" %}一次打印机。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
