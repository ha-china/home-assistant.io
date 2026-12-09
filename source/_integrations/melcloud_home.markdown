---
description: 有关如何将 MELCloud Home 与 Home Assistant 集成的说明。
ha_release: 2026.7
ha_domain: melcloud_home
---

**MELCloud Home** {% term integration %} 将 Home Assistant 连接到 [MELCloud Home](https://www.melcloudhome.com/)，这是三菱电机用于管理其空调和热泵产品的云服务。

## 使用场景

- 从 Home Assistant 仪表盘、脚本和自动化中控制您的空调和热泵区域。
- 当窗户打开或家中无人时关闭空调。
- 在能源仪表盘中跟踪设备的每月能耗。
- 当设备报告错误时收到通知。

## 支持的设备

该集成支持您已添加到 MELCloud Home 账户的三菱电机设备：

- **Air-to-Air（ATA）设备**：空调和空气源热泵室内机。
- **Air-to-Water（ATW）设备**：空气-水热泵，例如 Ecodan 系列，具有一个或两个供暖区域以及一个可选的热水水箱。

MELCloud Home 与经典版 MELCloud 是不同的服务。如果您使用的是经典版 MELCloud 应用，请改用 [MELCloud](/home-assistant/integrations/melcloud/) 集成。

## 前提条件

在设置该集成时，您需要以下信息：

- 您创建 MELCloud Home 账户时使用的电子邮件地址
- 与 MELCloud Home 账户关联的密码

您的设备必须已经添加到 MELCloud Home 应用中的账户里。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email:
    description: "您创建 MELCloud Home 账户时使用的电子邮件地址。"
Password:
    description: "与 MELCloud Home 账户关联的密码。"
{% endconfiguration_basic %}

要稍后更改电子邮件地址或密码，请重新配置该集成。

## 支持的功能

**MELCloud Home** {% term integration %} 会为每台设备创建一个设备（device），并带有以下实体。某些实体仅在该设备报告支持相应功能时才会创建。

### 二进制传感器

适用于 Air-to-Air 和 Air-to-Water 设备：

- **Error（错误）**：指示设备是否报告了错误。
- **Standby（待机）**：指示设备是否处于待机模式。
- **Holiday mode（假期模式）**：指示当前是否有假期正在运行。在计划的假期尚未开始时，它保持关闭状态。
- **Frost protection（防冻保护）**：指示是否启用了防冻保护。
- **Overheat protection（过热保护）**：指示是否启用了过热保护。
- **Frost protection active（防冻保护激活）**：指示防冻保护当前是否正在运行。对于 Air-to-Water 设备，当任一区域运行防冻保护时，它处于开启状态。
- **Overheat protection active（过热保护激活）**：指示过热保护当前是否正在运行。

仅适用于 Air-to-Water 设备：

- **Forced hot water（强制热水）**：指示强制热水模式是否处于活动状态。

### 温控（Climate）

该集成为每台 Air-to-Air 设备创建一个温控实体，并为每个 Air-to-Water 区域创建一个温控实体。

#### Air-to-Air（ATA）设备

每台空调或热泵室内机都作为一个温控实体呈现，具有以下功能（可用性取决于物理设备）：

- **HVAC 模式**：关闭、制热、制冷、自动、除湿、仅送风
- **风扇速度**：自动、速度 1–5（取决于您设备的速度档数）
- **垂直导风板**：自动、摆动、位置 1–5
- **水平导风板**：自动、摆动、左、中左、中、中右、右
- **目标温度**
- **当前室温**

#### Air-to-Water（ATW）设备

空气-水热泵的每个供暖区域都作为一个单独的温控实体呈现，命名为 **Zone 1** 和 **Zone 2**。仅当设备报告支持区域 2 时才会创建 Zone 2。

- **HVAC 模式**：关闭、制热、制冷（如果设备支持）
- **HVAC 动作**：制热中、制冷中、空闲（当设备停止或正在加热热水水箱时），或关闭
- **目标温度**（每个区域）
- **当前室温**（每个区域）

### 数字（Number）

适用于 Air-to-Air 和 Air-to-Water 设备：

- **Frost protection minimum temperature（防冻保护最低温度）** 和 **Frost protection maximum temperature（防冻保护最高温度）**：防冻保护的温度范围，介于 0 °C 和 30 °C 之间。
- **Overheat protection minimum temperature（过热保护最低温度）** 和 **Overheat protection maximum temperature（过热保护最高温度）**：过热保护的温度范围，对于 Air-to-Air 设备介于 31 °C 和 40 °C 之间，对于 Air-to-Water 设备介于 20 °C 和 60 °C 之间。

这些数字仅在相应的保护功能启用时可用。最低温度必须低于最高温度。

### 传感器

适用于 Air-to-Air 和 Air-to-Water 设备：

- **Energy consumed (monthly)（能耗（每月））**：设备在当月使用的能量。仅为带有电表（energy meter）的设备创建。
- **Signal strength（信号强度）**：设备的 Wi-Fi 信号强度。此实体默认处于禁用状态。

仅适用于 Air-to-Air 设备：

- **Room temperature（室温）**：当前测量的室温。
- **Outdoor temperature（室外温度）**：室外机测量的温度。在设备报告室外温度后创建，设置后最多可能需要 15 分钟。

仅适用于 Air-to-Water 设备：

- **Zone 1 room temperature（区域 1 室温）** 和 **Zone 2 room temperature（区域 2 室温）**：每个区域的室温。仅当设备报告支持区域 2 时才会创建 Zone 2。
- **Tank water temperature（水箱水温）**：当前测量的水箱水温。
- **Operation status（运行状态）**：热泵正在执行的操作：**Idle（空闲）**、**Heating water（加热水）**、**Heating zones（加热区域）**、**Cooling（制冷）** 或 **Frost protection（防冻保护）**。

### 开关

适用于 Air-to-Air 和 Air-to-Water 设备：

- **Frost protection（防冻保护）**：开启或关闭防冻保护。
- **Overheat protection（过热保护）**：开启或关闭过热保护。
- **Standby（待机）**：使设备进入或退出待机模式。仅为支持待机的设备创建。

### 热水器

带有热水水箱的 Air-to-Water 设备会获得一个 **Hot water（热水）** 热水器：

- **目标温度**：要加热到的水箱水温，在设备报告的限制范围内。
- **运行模式**：正常运行为 **Heat pump（热泵）**，或使用 **High demand（高需求）** 强制加热热水，这会优先于供暖区域加热水箱。

当设备断电或处于待机状态时，热水器显示为关闭。它无法打开或关闭设备，因为这也会影响供暖区域。要查看水箱当前是否正在加热，请使用 **Operation status（运行状态）** 传感器。

## 数据更新

该集成通过实时连接从 MELCloud Home 接收设备的状态变化。当该连接保持时，它还会作为后备手段每 10 分钟{% term polling polls %}一次 MELCloud Home API。如果连接断开，它会每 60 秒轮询一次，直到连接恢复。能耗和室外温度每 15 分钟获取一次。

您添加到或从 MELCloud Home 账户中移除的设备会自动添加到 Home Assistant 或从中移除。

## MELCloud Home 自动化示例

以下是一些帮助您入门的想法。

{% include docs/paste_yaml_tip.md %}

### 自动化：窗户打开时关闭空调

当窗户打开 2 分钟后关闭空调，以免您在为室外制冷或制热。

- **触发器**：实体：窗户传感器打开，持续 2 分钟
- **动作**：温控：关闭空调

{% details "YAML example for turning off the air conditioning when a window opens" %}

{% example %}
automation: |
  alias: "Turn off the air conditioning when the window opens"
  triggers:
    - trigger: state
      entity_id: binary_sensor.living_room_window
      to: "on"
      for:
        minutes: 2
  actions:
    - action: climate.turn_off
      target:
        entity_id: climate.living_room_ac
{% endexample %}

{% enddetails %}

### 自动化：设备报告错误时通知

当设备报告错误时，在您的手机上收到通知。

- **触发器**：实体：设备的 **Error（错误）** 二进制传感器打开
- **动作**：通知：向您的手机发送通知消息

{% details "YAML example for a notification when a unit reports an error" %}

{% example %}
automation: |
  alias: "Notify when the air conditioning reports an error"
  triggers:
    - trigger: state
      entity_id: binary_sensor.living_room_ac_error
      to: "on"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_phone
      data:
        title: "Air conditioning"
        message: >-
          The living room air conditioning reported an error.
          Check the MELCloud Home app for details.
{% endexample %}

{% enddetails %}

## 已知限制

- 该集成使用云服务。没有互联网连接时无法工作，并且您使用遥控器或 MELCloud Home 应用所做的更改最多可能需要 60 秒才能显示在 Home Assistant 中。
- 处于制热模式的 Air-to-Water 区域显示为 **Heat（制热）**，无论设备是按室温、出水温度还是供暖曲线进行控制。从 Home Assistant 将区域设置为 **Heat（制热）** 或 **Cool（制冷）** 会保持其控制模式。处于供暖曲线上的区域在设置为 **Cool（制冷）** 时会切换为室温控制，因为制冷没有供暖曲线。
- 每月能耗从每月第一天的 UTC 午夜开始计算。
- Air-to-Water 区域无法单独关闭。将某个区域设置为 **Off（关闭）** 会关闭整个热泵，这也会停止另一个区域和热水。要仅停止加热一个区域，请改为降低其目标温度。

## 故障排除

### 无法设置集成

请检查您能否使用相同的电子邮件地址和密码登录 MELCloud Home 应用。如果您使用的是经典版 MELCloud 应用，请改用 [MELCloud](/home-assistant/integrations/melcloud/) 集成。

### 集成要求您重新进行身份验证

当您的密码已更改或您的登录不再被接受时，会发生这种情况。请按照集成上的重新身份验证提示操作，并输入您当前的密码。

### 缺少某个实体

某些实体仅在您的设备报告支持相应功能时才会创建，例如电表、室外温度传感器、区域 2 或待机模式。请在 MELCloud Home 应用中检查您设备的功能。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
