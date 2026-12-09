---
description: 将 LetPot 水培花园集成到 Home Assistant 的说明。
ha_release: 2025.2
ha_domain: letpot
---

**LetPot** {% term integration %} 允许您将 [LetPot](https://letpot.com/) 水培花园/系统集成到 Home Assistant 中。

## 支持的设备

以下设备受此集成支持：

- LetPot Air (LPH-AIR)
- LetPot Max (LPH-MAX)
- LetPot Mini (LPH-MINI)
- LetPot Pro (LPH-PRO)
- LetPot Senior (LPH-SE)

## 前提条件

要使用此集成，您必须先创建一个 LetPot 账户，并使用官方应用将您的水培花园连接到 Wi-Fi。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email:
    description: "您的 LetPot 账户的电子邮箱地址。"
    required: true
    type: string
Password:
    description: "您的 LetPot 账户的密码。"
    required: true
    type: string
{% endconfiguration_basic %}

## 支持的功能

**LetPot** 集成提供以下实体。

### 二进制传感器

- **Pump（水泵）**：指示水泵是否正在运行（开启）或空闲（关闭）。更新可能会被设备延迟，直到另一个实体更新。
  - 适用于 LetPot Air 设备，以及其他会报告此值的其他设备型号。
  - 不适用于 LetPot Pro 设备。

此外，还提供用于可能问题的二进制传感器：

- **Low nutrients（营养液不足）**：指示用于自动模式的营养液箱（几乎）已空，需要补充。
  - 适用于 LetPot Max 设备。
- **Low water（水位不足）**：指示水箱（几乎）已空，需要补充。
  - 适用于除 LetPot Pro 之外的所有设备。
- **Pump error（水泵错误）**：指示水泵检测到水流问题，需要清洁。
  - 适用于部分会报告此值的 LetPot Mini 和 LetPot SE 设备。
- **Refill error（补水错误）**：指示用于自动模式补水的外部水箱/进水口未能向主水箱注水。如果您看到补水错误，请检查外部水箱/进水口及其与主水箱的连接。
  - 适用于 LetPot Max 设备。

{% important %}
用于问题检测的二进制传感器默认处于禁用状态。如果您想使用它们，需要先启用它们。有关如何操作的更多信息，请参阅[启用或禁用实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)文档。
{% endimportant %}

### 数字（number）

- **Plants age（植物年龄）**：水培花园中的植物已生长的天数/自种植以来的天数。当 **Power（电源）** 开关开启时，设备会自动更新此值。编辑该值可以重新开始计数，或使用您自己的逻辑。

对于 LetPot Max 设备，还提供以下数字：

- **Light brightness（灯光亮度）**：设置内置灯光的亮度级别。可接受的值为 1（最低）到 8（最高）。

### 选择（select）

- **Light mode（灯光模式）**：将内置灯光模式设置为水果/花卉模式（启用红色和白色 LED）或蔬菜/香草模式（启用红色、白色和蓝色 LED）。

根据设备支持情况，还提供更多选择：

- **Light brightness（灯光亮度）**：将内置灯光亮度设置为低或高。
  - 适用于 LetPot Air 设备，以及部分支持调节亮度的 LetPot SE 设备。
- **Temperature unit on display（显示屏温度单位）**：设置设备显示屏上显示的温度单位。
  - 适用于 LetPot Max 设备，但不适用于序列号以 `LPH63` 开头的设备。

### 传感器

对于 LetPot Max 设备，提供以下传感器：

- **Temperature（温度）**：设备测量的环境温度。
- **Water level（水位）**：水箱中水的填充百分比。官方应用会将 0-30% 显示为“低”，30-90% 显示为“中”，90% 或以上显示为“高”。

### 开关

- **Power（电源）**：用于开启/关闭设备的主开关。设备功能（如内置灯光和水泵）仅在电源开启时才会运行。
- **Pump cycling（水泵循环）**：开启/关闭水泵的循环运行。开启后，水泵将间歇性运行（由设备控制），可以通过 **Pump（水泵）** 二进制传感器进行跟踪。

对于带有可静音警报的设备，还提供以下开关：

- **Alarm sound（警报声音）**：开启/关闭警报声音。

对于 LetPot Max 设备，还提供以下开关：

- **Auto mode（自动模式）**：开启/关闭自动模式，该模式会在需要时自动为花园添加水和营养液。

### 时间（time）

- **Light on（灯光开启）**：内置灯光开启的时间。
- **Light off（灯光关闭）**：内置灯光关闭的时间。

{% note %}

当 **Light on（灯光开启）** 和 **Light off（灯光关闭）** 设置为相同时间时，内置灯光将被关闭。

{% endnote %}

## 数据更新

当设备状态发生变化时，该集成会接收推送更新，从而实现 Home Assistant 中数据的即时更新。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
