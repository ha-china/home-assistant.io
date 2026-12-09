---
description: 将 Vitesy 设备集成到 Home Assistant 的说明。
ha_release: '2026.10'
ha_domain: vitesy
---

**Vitesy** {% term integration %} 通过 Vitesy Hub 云服务将 Home Assistant 连接到您的 [Vitesy](https://vitesy.com/) 空气质量设备。

Vitesy 生产智能空气净化器和空气质量监测仪。此集成会读取您 Vitesy Hub 账户中每台设备上报到云端的空气质量评分、环境测量数据、电池电量和充电状态，以及维护计划。

## 使用场景

- 关注冰箱内的空气质量，并在空气质量下降时收到通知。
- 跟踪房间内的温度、湿度和二氧化碳，例如了解何时该开窗。
- 跟踪冰箱门打开的频率和时长。
- 从 Home Assistant 切换净化器模式，例如在采购食品回家后进行强力净化。
- 在净化滤网需要清洁或更换时收到提醒。
- 清洁滤网或冰箱后，从 Home Assistant 重置维护提醒。

## 支持的设备

支持以下设备：

- Vitesy Shelfy（冰箱空气净化器）
- Vitesy Natede
- Vitesy Eteria

## 前提条件

- 一个 Vitesy Hub 账户。请在 **Vitesy Hub** 移动应用中创建。
- 将您的设备添加到 Vitesy Hub 应用，并确保其处于在线状态。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email:
  description: "您的 Vitesy Hub 账户的电子邮箱地址。"
Password:
  description: "您的 Vitesy Hub 账户的密码。"
{% endconfiguration_basic %}

## 支持的功能

您 Vitesy Hub 账户中的每台设备都会作为单独的设备添加到 Home Assistant，并带有以下实体（entity）。

### 传感器

- **空气质量评分**
  - **描述**：设备上报的总体空气质量评分（以百分比 % 表示），从 0（差）到 100（优）。
- **冰箱温度**
  - **描述**：冰箱内部测得的温度。
  - **适用于**：Shelfy
- **开门次数**
  - **描述**：最近一个测量周期内统计的冰箱门打开次数。
  - **适用于**：Shelfy
- **开门时长**
  - **描述**：最近一个测量周期内冰箱门打开的总时长。
  - **适用于**：Shelfy
- **温度**
  - **描述**：房间内测得的温度。
  - **适用于**：Natede、Eteria
- **湿度**
  - **描述**：房间内测得的相对湿度。
  - **适用于**：Natede、Eteria
- **挥发性有机化合物含量**
  - **描述**：空气中挥发性有机化合物（VOC）的浓度，单位为百万分率（ppm）。
  - **适用于**：Natede、Eteria
- **二氧化碳**
  - **描述**：空气中二氧化碳（CO₂）的浓度，单位为百万分率（ppm）。
  - **适用于**：Natede、Eteria
- **一氧化碳**
  - **描述**：空气中一氧化碳（CO）的浓度，单位为百万分率（ppm）。
  - **适用于**：配备一氧化碳传感器的 Natede 型号
- **PM2.5**
  - **描述**：空气中细颗粒物（PM2.5）的浓度，单位为微克每立方米（µg/m³）。
  - **适用于**：Natede
- **电池**
  - **描述**：电池电量。在设备页面上显示为诊断信息。
  - **适用于**：Shelfy
- **风扇转速**
  - **描述**：设备正在运行的程序的风扇转速：**低**、**中**或**高**。在设备页面上显示为诊断信息。
  - **适用于**：当前运行的程序会上报风扇转速的设备
- **功率级别**
  - **描述**：设备正在运行的程序的功率级别：**低**、**中**或**高**。在设备页面上显示为诊断信息。
  - **适用于**：当前运行的程序会上报功率级别的设备
- **最后更新**
  - **描述**：设备上次向 Vitesy Hub 发送测量数据的时间。在设备页面上显示为诊断信息。此传感器默认处于禁用状态。
- **滤网更换到期**
  - **描述**：净化滤网下次需要清洁或更换的日期。在设备页面上显示为诊断信息。
- **冰箱清洁到期**
  - **描述**：冰箱下次需要清洁的日期。在设备页面上显示为诊断信息。
  - **适用于**：Shelfy

### 二元传感器

- **充电中**
  - **描述**：显示电池当前是否正在充电。在设备页面上显示为诊断信息。
  - **适用于**：Shelfy

### 按钮

- **标记滤网已更换**
  - **描述**：告知 Vitesy Hub 您已清洁或更换了净化滤网。这将开始一个新的维护周期，并更新**滤网更换到期**日期。显示在设备页面的配置部分。
- **标记冰箱已清洁**
  - **描述**：告知 Vitesy Hub 您已清洁了冰箱。这将开始一个新的维护周期，并更新**冰箱清洁到期**日期。显示在设备页面的配置部分。
  - **适用于**：Shelfy

### 选择器

- **模式**
  - **描述**：净化器的工作模式：**Eco**、**Shelf** 或 **Boost**。设备会在下次唤醒时应用新模式，这可能需要几分钟时间。在此之前，选择器已经显示您选择的模式。
  - **适用于**：Shelfy

## 数据更新

**Vitesy** 集成每 5 分钟对 Vitesy Hub 云服务进行一次 {% term polling "polling 轮询" %}。

## Vitesy 自动化示例

此集成提供的传感器是构建空气质量和维护自动化的良好基础。
以下是一些帮助您入门的思路。

{% include docs/paste_yaml_tip.md %}

### 自动化：空气质量下降时通知

当空气质量评分低于某个阈值时，向您的手机发送通知。

- **触发器**：数值状态越过阈值
  - **目标**：空气质量评分（`sensor.shelfy_air_quality_score`）
  - **低于**：`40`
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "空气质量下降时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the Vitesy air quality drops"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.shelfy_air_quality_score
      below: 40
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The air quality score has dropped to
          {{ states('sensor.shelfy_air_quality_score') }}.
{% endexample %}

{% enddetails %}

### 自动化：提醒我清洁滤网

在净化滤网需要维护的当天发送通知。

- **触发器**：时间
  - **目标**：滤网更换到期（`sensor.shelfy_filter_change_due`）
  - **在时间**：Shelfy 滤网更换到期传感器
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "滤网维护提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Remind me to clean the Vitesy filter"
  triggers:
    - trigger: time
      at: sensor.shelfy_filter_change_due
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "It's time to clean the Vitesy filter."
{% endexample %}

{% enddetails %}

## 已知限制

- Home Assistant 只会创建设备上报给 Vitesy Hub 的环境传感器。具体集合取决于设备型号及其传感器硬件。
- 此集成依赖 Vitesy Hub 云服务，需要有效的互联网连接。

## 故障排除

### 无法进行身份验证

#### 症状：设置过程中出现“身份验证无效”，或稍后出现重新进行身份验证的通知

设置失败并显示身份验证无效的消息，或者 Home Assistant 要求您对之前正常工作的条目重新进行身份验证。

#### 描述

Home Assistant 中存储的 Vitesy Hub 凭据不再被云服务接受。这通常发生在您在 Vitesy Hub 应用中更改了账户密码之后。

#### 解决方法

1. 确认您可以使用相同的电子邮箱和密码登录 **Vitesy Hub** 移动应用。
2. 在 Home Assistant 中，前往 **{% my integrations title="Settings > Devices & services" %}**。
3. 选择 **Vitesy** 集成。
4. 如果显示**重新配置**或**重新进行身份验证**提示，请按照提示操作并输入当前密码。

### 未创建任何设备或传感器

#### 症状：集成已设置成功，但没有出现任何设备或实体

#### 描述

Home Assistant 只会为 Vitesy Hub 账户至少上报过一次的硬件创建设备。

#### 解决方法

1. 打开 **Vitesy Hub** 移动应用，确认设备已显示且处于在线状态。
2. 等待设备发布新的测量数据，然后从**设置** > **设备与服务**中重新加载 **Vitesy** 集成。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
