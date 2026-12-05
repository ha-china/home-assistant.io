---
description: 控制 Nice G.O. 车库门
ha_release: '2024.9'
ha_domain: nice_go
---

**Nice G.O.** {% term integration %} 用于与 [Nice/Linear](https://linear-solutions.com/) 和 [Mighty Mule](https://mightymule.com/) 产品集成。
该集成用于这些公司生产的车库门和开门器。

Home Assistant 中的设备名称是根据您在 Nice G.O. 手机应用中定义的名称生成的。

## 前提条件

请确保您拥有一个可正常使用的 Nice G.O. 应用账户，并准备好您的电子邮件和密码。

{% include integrations/config_flow.md %}

## 卷帘（Cover）

与您的 Nice G.O. 账户关联的车库门将显示为卷帘（cover）。

## 事件（Event）

每当栏杆受到阻碍时，栏杆受阻事件实体就会被触发。任何导致关闭失败的情况都可能触发此事件，包括关闭过程中光束被阻挡、关闭前光束被阻挡，以及有物体挡在中间。

## 灯（Light）

车库门上的灯将显示为灯（light）。

## 开关（Switch）

每个设备都会提供一个用于开启和关闭度假模式的开关。度假模式可防止通过物理控制点（如墙壁控制台、无线键盘、遥控器或 HomeLink）操作门。但仍可以通过 Home Assistant 进行控制。

## 移除集成

该集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
