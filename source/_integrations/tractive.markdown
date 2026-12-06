---
description: 如何在 Home Assistant 中集成 Tractive 的说明。
ha_release: 2021.9
ha_domain: tractive
---

[Tractive](https://tractive.com/en/) 是一家奥地利公司，利用 GPS 和 GSM 技术为宠物和其他动物开发实时定位追踪器。

**Tractive** {% term integration %} 将您宠物的位置及其 Tractive 追踪器的状态引入 Home Assistant。您可以在地图上查看宠物的位置，并在仪表盘上关注宠物的活动和睡眠。

使用场景：当您的狗离开家时收到通知，并开启实时追踪以便更快找到它。在电池耗尽前收到为追踪器充电的提醒。让追踪器发出蜂鸣声或亮灯，以便在黑暗中找到您的猫。如果您的追踪器提供健康数据，还可以关注宠物是否达到每日活动目标。

## 支持的设备

该集成支持您 Tractive 账户中已分配给宠物的所有 Tractive GPS 追踪器。

## 不支持的设备

以下追踪器不受该集成支持：

- 从其他 Tractive 账户共享给您的追踪器。详情请参阅[已知限制](#known-limitations)。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email:
  description: 您 Tractive 账户的电子邮箱地址。
Password:
  description: 您 Tractive 账户的密码。
{% endconfiguration_basic %}

## 支持的功能

**Tractive** 集成为您 Tractive 账户中注册的每只宠物提供以下实体。该集成为每只宠物创建两个设备：一个名为 **Tracker** 加上追踪器 ID 的追踪器设备，包含与追踪器硬件相关的实体；以及一个以您的宠物命名的设备，包含活动、休息、睡眠、健康状态和体重传感器。

### 二进制传感器（binary sensor）

- **充电中**
  - **描述**：追踪器是否正在充电。
  - **备注**：仅为报告充电状态的追踪器创建。
- **省电模式**
  - **描述**：追踪器是否处于省电区域。

### 设备追踪器（device tracker）

- **Tracker**
  - **描述**：追踪器报告的宠物当前位置。该实体使用追踪器设备的名称。
  - **备注**：当位置来自附近安装了 Tractive 应用的手机时，实体的来源类型为蓝牙（Bluetooth）而非 GPS。

### 传感器（sensor）

- **活动时间**
  - **描述**：您的宠物今天的活动时间。
- **电池**
  - **描述**：追踪器的电池电量。
- **每日目标**
  - **描述**：在 Tractive 应用中为您的宠物设置的每日活动目标。
- **白天睡眠**
  - **描述**：您的宠物白天睡眠的时间。
- **夜间睡眠**
  - **描述**：您的宠物夜间睡眠的时间。
- **休息时间**
  - **描述**：您的宠物今天的休息时间。
- **静息心率状态**
  - **描述**：与基线相比，您的宠物静息心率的状态，如 Tractive 应用中所示。
  - **选项**：升高、正常
- **静息呼吸频率状态**
  - **描述**：与基线相比，您的宠物静息呼吸频率的状态，如 Tractive 应用中所示。
  - **选项**：升高、正常
- **抓挠状态**
  - **描述**：与平时水平相比，您的宠物抓挠行为的状态，如 Tractive 应用中所示。
  - **选项**：不频繁、正常
- **状态**
  - **描述**：追踪器的当前状态。
  - **选项**：位置不准确、未上报、正常运行、用户关机、系统启动
- **体重**
  - **描述**：您宠物的体重，存储在 Tractive 应用中您宠物的资料里。
  - **备注**：如果未为您的宠物设置体重，实体状态为 `unknown`。Home Assistant 每 30 分钟检查一次体重变化。

{% note %}
**活动时间**、**每日目标**、**白天睡眠**、**夜间睡眠**、**休息时间**、**静息心率状态**、**静息呼吸频率状态**和**抓挠状态**传感器仅为追踪器提供健康数据的宠物创建。不具备健康功能的追踪器以及订阅已失效的追踪器不提供这些数据。
在追踪器上传了足够的当天数据之前，健康状态传感器可能会显示前一天的状态。
在 Tractive 为您的宠物计算基线期间、追踪器同步数据之前，以及数据不足的日子里，健康状态传感器的状态为 `unknown`。
{% endnote %}

### 开关（switch）

- **蜂鸣器**
  - **描述**：打开或关闭追踪器的蜂鸣器，例如帮助您找到宠物。
- **LED**
  - **描述**：打开或关闭追踪器的 LED 灯。
- **实时追踪**
  - **描述**：打开或关闭实时追踪。开启实时追踪后，追踪器会更频繁地报告其位置。

{% note %}
当追踪器处于省电区域时，这些开关不可用。
{% endnote %}

## Tractive 自动化示例

以下示例展示了如何在 Home Assistant 自动化中使用您的 Tractive 追踪器。它们只是起点，您可以加以调整来创建自己的自动化。

{% include docs/paste_yaml_tip.md %}

### 自动化：宠物离开家时通知

当您的宠物离开家庭地理区域（zone）时，此自动化会向您的移动设备发送通知，并开启实时追踪，以便在您寻找宠物时追踪器更频繁地报告其位置。如果您在 Tractive 应用中在家中设置了省电区域，则**实时追踪**开关在追踪器离开该区域之前不可用。请将示例中的实体 ID 替换为您自己的 Tractive 追踪器和移动设备的实体 ID。

- **触发器**：离开地理区域
  - **目标**：Tracker ABCD1234 (`device_tracker.tracker_abcd1234`)
  - **地理区域**：Home (`zone.home`)
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)
  - **消息**：`Your pet has left home. Live tracking is now on.`
- **动作**：打开开关
  - **目标**：Tracker ABCD1234 实时追踪 (`switch.tracker_abcd1234_live_tracking`)

{% details "宠物离开家时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the pet leaves home"
  triggers:
    - trigger: zone.left
      target:
        entity_id: device_tracker.tracker_abcd1234
      options:
        zone: zone.home
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Your pet has left home. Live tracking is now on."
    - action: switch.turn_on
      target:
        entity_id: switch.tracker_abcd1234_live_tracking
{% endexample %}

{% enddetails %}

### 自动化：提醒您为追踪器充电

当追踪器的电池电量低于 20% 时，此自动化会向您的移动设备发送通知，以便您在电池耗尽前为其充电。请将示例中的实体 ID 替换为您自己的 Tractive 追踪器和移动设备的实体 ID。

- **触发器**：电池电量越过阈值
  - **目标**：Tracker ABCD1234 电池 (`sensor.tracker_abcd1234_battery`)
  - **阈值类型**：低于 20%
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)
  - **消息**：包含当前电池电量的消息

{% details "提醒您为追踪器充电的 YAML 示例" %}

{% example %}
automation: |
  alias: "Remind me to charge the pet tracker"
  triggers:
    - trigger: battery.level_crossed_threshold
      target:
        entity_id: sensor.tracker_abcd1234_battery
      options:
        threshold:
          type: below
          value:
            number: 20
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The pet tracker battery is at
          {{ states('sensor.tracker_abcd1234_battery') }}%.
          Time to charge it.
{% endexample %}

{% enddetails %}

## 数据更新

**Tractive** 集成从 Tractive API 接收推送更新。集成启动时，会一次性获取您的追踪器和宠物的当前状态。此后，Tractive API 会在状态变化（如新位置、电池电量或活动数据）发生时将其发送到 Home Assistant，因此实体无需 {% term polling %} 即可近乎实时地更新。唯一的例外是**体重**传感器：集成每 30 分钟从您宠物的资料中读取一次体重。

## 已知限制

- 该集成需要 Tractive Premium 订阅。
- 您的 Tractive 账户必须允许使用电子邮箱地址和密码登录。仅支持使用 Google 或 Apple 账户登录的账户不受支持。
- 从其他账户共享到您账户的追踪器（宠物）在 Home Assistant 中不可见。您需要将拥有追踪器（宠物）的每个 Tractive 账户分别设置为单独的集成条目。

## 故障排除

{% details "设置期间无法登录" %}

### 症状："Invalid authentication"

当您尝试设置集成时，表单显示消息 "Invalid authentication"。

#### 描述

Tractive API 未接受您输入的电子邮箱地址和密码。

#### 解决方法

1. 前往 [Tractive 网页应用](https://my.tractive.com/)，检查您能否使用相同的电子邮箱地址和密码登录。
2. 如果您通常使用 Google 或 Apple 账户登录，请确保您的 Tractive 账户也设置了密码。该集成仅支持使用电子邮箱地址和密码登录。
3. 使用在 Tractive 网页应用中有效的电子邮箱地址和密码重新设置集成。

{% enddetails %}

{% details "设置因请求过多而失败" %}

### 症状："Too many requests. Please try again later."

当您尝试设置集成、重新配置集成或重新登录时，表单显示消息 "Too many requests. Please try again later."。

#### 描述

Tractive API 限制了短时间内接受的请求数量。达到该限制后，它会在一段时间内拒绝新的登录尝试。

#### 解决方法

等待几分钟，然后重试。

{% enddetails %}

{% details "缺少宠物或追踪器" %}

### 症状：Tractive 应用中的宠物或追踪器未显示在 Home Assistant 中

您在 Tractive 应用中看到某只宠物或追踪器，但 Home Assistant 中没有对应的设备或实体。

#### 描述

该集成仅添加在您用于设置集成的 Tractive 账户中已分配给宠物的追踪器。没有追踪器的宠物，以及其他账户共享给您的追踪器，都会被跳过。集成在启动时查找宠物和追踪器，因此您稍后分配的追踪器只有在重新加载集成后才会显示。

#### 解决方法

1. 在 Tractive 应用中，确保追踪器已分配给一只宠物。
2. 如果追踪器是从其他账户共享给您的，请使用拥有该追踪器的 Tractive 账户再次添加集成。每个账户都有自己的条目。
3. 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并选择 **Tractive**。在该条目旁边，选择三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **重新加载**。

{% enddetails %}

{% details "缺少活动和睡眠传感器" %}

### 症状：活动时间、每日目标、白天睡眠、夜间睡眠和休息时间传感器缺失

您宠物在 Home Assistant 中的设备有**体重**传感器，但没有活动、休息或睡眠传感器。

#### 描述

该集成仅在追踪器提供健康数据时才创建这些传感器。这取决于追踪器型号和您的订阅。集成在启动时检查健康数据，因此稍后才可用的健康数据（例如在您升级订阅后）对应的传感器只有在重新加载集成后才会显示。

#### 解决方法

1. 在 Tractive 应用中，检查您能否看到宠物的活动和睡眠数据。如果应用未显示这些数据，说明您的追踪器或订阅不提供这些数据。
2. 如果应用显示了数据，请前往 {% my integrations title="**Settings** > **Devices & services**" %} 并选择 **Tractive**。在该条目旁边，选择三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **重新加载**。

{% enddetails %}

{% details "开关不可用" %}

### 症状：蜂鸣器、LED 和实时追踪开关显示为不可用

追踪器的其他实体正常工作，但开关显示为不可用。

#### 描述

追踪器处于省电区域。当追踪器报告其处于省电区域时，开关不可用。

#### 解决方法

等待追踪器离开省电区域。开关会自动恢复可用。要检查追踪器是否处于省电区域，请启用追踪器的**省电模式**二进制传感器，该传感器默认处于禁用状态。

{% enddetails %}

{% details "Home Assistant 要求您重新登录" %}

### 症状：Home Assistant 要求您重新验证 Tractive 集成

Tractive 实体停止更新，并且 Home Assistant 显示 Tractive 集成需要您的关注。

#### 描述

Tractive API 不再接受已保存的凭据，例如因为您更改了 Tractive 密码。

#### 解决方法

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 在 Tractive 条目上，按照提示重新验证，并输入您当前的 Tractive 电子邮箱地址和密码。

如果 Home Assistant 显示消息 "The login details correspond to a different account"，说明您输入了另一个 Tractive 账户的凭据。请重新开始，并输入您用于设置此集成条目的账户的凭据。要添加其他账户，请改为再次添加集成。

要在 Home Assistant 要求之前更新凭据，请选择 Tractive 条目旁边的三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **重新配置**。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
