---
description: 有关如何将 Airpatrol 空调控制器集成到 Home Assistant 的说明。
ha_release: 2026.1
ha_domain: airpatrol
---

**Airpatrol** {% term integration %} 允许您在 Home Assistant 中通过 [Airpatrol](https://www.airpatrol.com/) 设备控制空调设备。


## 前提条件


{% important %}
您的 Airpatrol WiFi 设备必须先通过 Airpatrol 原生应用程序进行配置，然后才能与此集成（integration）一起使用。这包括设置 Wi-Fi 连接以及任何初始设备配置。
{% endimportant %}


{% include integrations/config_flow.md %}


{% configuration_basic %}
Email:
    description: 您在 Airpatrol 应用程序中账户的电子邮箱。
Password:
    description: 您在 Airpatrol 应用程序中账户的密码。
{% endconfiguration_basic %}


## 支持的功能


### Climate


该集成将为发现的每套空调系统创建一个 climate 实体（entity）。该 climate 实体允许您控制：


- **HVAC 模式**：设置运行模式，例如关闭、制热和制冷。
- **目标温度**：设置制热或制冷的期望温度。
- **风扇模式**：控制风扇速度（如果您的系统支持）。

### 传感器

该集成将为发现的每套空调系统创建以下传感器：

- **温度**：显示房间内的当前温度（°C）。
- **湿度**：显示房间内的当前湿度。


## 数据更新

该集成每分钟{% term polling polls %}一次 Airpatrol 云端。

## 已知限制


某些功能可能不可用，具体取决于您的 Airpatrol 型号和固件版本。请查阅您的特定设备的 Airpatrol 文档以了解可用功能。此集成仅在 **Airpatrol WiFi v5** 上进行过测试。


## 移除集成


此集成遵循标准的集成移除流程，无需额外的步骤。


{% include integrations/remove_device_service.md %}
